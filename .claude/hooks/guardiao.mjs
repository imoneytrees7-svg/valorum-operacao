#!/usr/bin/env node
// Guardião de aprovações — hook PreToolUse do Claude Code.
// Recebe o JSON da chamada de ferramenta no stdin. Sai com código 2 (bloqueia) e explica no stderr,
// ou com 0 (permite). Vale também para subagentes.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const REGISTRO = path.join(ROOT, 'OPERACAO', 'GESTAO', 'APROVACOES', 'REGISTRO.jsonl');
const LOG_BLOQUEIOS = path.join(ROOT, 'OPERACAO', 'GESTAO', 'BLOQUEIOS.jsonl');

// Arquivos que só o humano altera.
const PROTEGIDOS = [
  /OPERACAO\/GESTAO\/APROVACOES\/REGISTRO\.jsonl$/i,
  /\.claude\/settings(\.local)?\.json$/i,
  /\.claude\/hooks\//i,
  /OPERACAO\/DIRETORIA\/REGRAS_OPERACIONAIS\.md$/i,
];
// Comandos de terminal com efeito externo ou irreversível.
const EXTERNOS = [
  [/\bgit\s+push\b/i, 'git push'],
  [/\bnpm\s+publish\b/i, 'npm publish'],
  [/\b(vercel|netlify|wrangler|firebase|surge|gh-pages)\b.*\b(deploy|publish|--prod)\b/i, 'deploy'],
  [/\b(vercel)\b(\s+--prod)?\s*$/i, 'deploy vercel'],
  [/\bgh\s+(release|repo\s+create|pr\s+create|issue\s+create)\b/i, 'GitHub CLI com efeito externo'],
  [/\bcurl\b[^|]*\s(-X\s*(POST|PUT|PATCH|DELETE)|--data\b|-d\s|--form\b|-F\s)/i, 'curl com envio de dados'],
  [/\b(Invoke-WebRequest|Invoke-RestMethod|iwr|irm)\b[^|]*-Method\s+(Post|Put|Patch|Delete)/i, 'requisição HTTP de escrita'],
  [/\b(wget)\b[^|]*--post/i, 'wget POST'],
  [/\b(scp|sftp|rsync)\b/i, 'envio de arquivos para servidor'],
  [/\bSend-MailMessage\b/i, 'envio de e-mail'],
  [/\b(npm|pnpm|yarn)\s+(i|install|add)\s+-g\b/i, 'instalação global de pacote'],
  [/\bwinget\s+install\b|\bchoco\s+install\b/i, 'instalação de software'],
];
// Ferramentas MCP com efeito externo (envio, publicação, anúncios, dinheiro).
const MCP_EXTERNO = /(send|post_message|reply|publish_to_web|share|create_campaign|update_campaign|campaign|budget|create_ad|update_ad|ads_|charge|refund|payment|checkout|transfer|payout|invoice|deploy)/i;

function bloquear(motivo, ferramenta) {
  try { fs.appendFileSync(LOG_BLOQUEIOS, JSON.stringify({ em: new Date().toISOString(), ferramenta, motivo }) + '\n'); } catch {}
  process.stderr.write(`BLOQUEADO pelo guardião de aprovações: ${motivo}\n` +
    `Regra: OPERACAO/DIRETORIA/REGRAS_OPERACIONAIS.md §4. Crie um pedido com ` +
    `"node OPERACAO/ops.mjs aprovacao pedir --acao \\"...\\" --escopo <bash|nome-da-ferramenta>" e peça ao humano para aprovar no terminal dele. Nunca simule aprovação.\n`);
  process.exit(2);
}
function aprovado(id, escopo) {
  if (!fs.existsSync(REGISTRO)) return false;
  const r = fs.readFileSync(REGISTRO, 'utf8').split(/\r?\n/).filter(Boolean).map(l => { try { return JSON.parse(l); } catch { return {}; } }).filter(x => x.id === id).pop();
  if (!r || r.decisao !== 'APROVADO' || r.por !== 'humano') return false;
  if (r.expira_em && new Date(r.expira_em) < new Date()) return false;
  return r.escopo === escopo || r.escopo === '*';
}
function aprovacaoDaFerramenta(nome) {
  if (!fs.existsSync(REGISTRO)) return false;
  const linhas = fs.readFileSync(REGISTRO, 'utf8').split(/\r?\n/).filter(Boolean).map(l => { try { return JSON.parse(l); } catch { return {}; } });
  const ultimos = new Map(); for (const r of linhas) ultimos.set(r.id, r);
  return [...ultimos.values()].some(r => r.decisao === 'APROVADO' && r.por === 'humano' && r.escopo === nome && (!r.expira_em || new Date(r.expira_em) >= new Date()));
}
const norm = p => String(p || '').replace(/\\/g, '/');

let entrada = '';
process.stdin.on('data', c => (entrada += c));
process.stdin.on('end', () => {
  let ev; try { ev = JSON.parse(entrada || '{}'); } catch { process.exit(0); }
  const tool = ev.tool_name || ''; const inp = ev.tool_input || {};

  // 1) Escrita em arquivos protegidos
  if (/^(Write|Edit|MultiEdit|NotebookEdit)$/.test(tool)) {
    const alvo = norm(inp.file_path || inp.notebook_path);
    for (const re of PROTEGIDOS) if (re.test(alvo)) bloquear(`alteração de arquivo protegido (${alvo}). Só o humano altera este arquivo.`, tool);
    process.exit(0);
  }

  // 2) Terminal
  if (/^(Bash|PowerShell)$/.test(tool)) {
    const cmd = String(inp.command || '');
    if (/ops\.mjs["']?\s+(aprovar|reprovar)\b/i.test(cmd)) bloquear('registrar aprovação/reprovação é exclusivo do humano, no terminal dele.', tool);
    if (/REGISTRO\.jsonl/i.test(cmd) && !/^\s*(cat|type|Get-Content|gc)\b/i.test(cmd)) bloquear('o registro de aprovações não pode ser manipulado por comando.', tool);
    if (/(settings(\.local)?\.json|\.claude[\\/]+hooks)/i.test(cmd) && /(Set-Content|Out-File|Add-Content|Remove-Item|Move-Item|Copy-Item|rm\s|mv\s|cp\s|>|sed\s+-i|del\s)/i.test(cmd)) bloquear('configurações e hooks de segurança só podem ser alterados pelo humano.', tool);
    for (const [re, nome] of EXTERNOS) {
      if (re.test(cmd)) {
        const m = cmd.match(/APROVACAO=(A-\d{4})/);
        if (m && aprovado(m[1], 'bash')) process.exit(0);
        bloquear(`ação externa "${nome}" exige aprovação humana (marque o comando com APROVACAO=A-xxxx de um pedido aprovado com escopo "bash").`, tool);
      }
    }
    process.exit(0);
  }

  // 3) Ferramentas MCP com efeito externo
  if (tool.startsWith('mcp__') && MCP_EXTERNO.test(tool.split('__').pop())) {
    if (aprovacaoDaFerramenta(tool)) process.exit(0);
    bloquear(`a ferramenta ${tool} tem efeito externo e exige pedido aprovado com escopo "${tool}".`, tool);
  }
  process.exit(0);
});
