// Publica a nova versão do Valorum na Vercel (projeto valorum-dash). Rodado pelo humano, no terminal dele.
// Passos: confere o pedido de aprovação e o teste de migração, pergunta pela cópia do banco, faz login na Vercel,
// gera uma PRÉVIA (endereço próprio, não mexe no site) e só põe no ar depois de você digitar PUBLICAR.
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import readline from 'node:readline';
import fs from 'node:fs';
import path from 'node:path';
const HERE=path.dirname(fileURLToPath(import.meta.url));
const OPS=path.resolve(HERE,'../../../ops.mjs');
// Uso: node publicar.mjs [pasta do pacote] [pedido]. Padrão: site completo (página de vendas + app em /login), pedido A-0021 (Análise do ano em linguagem simples, T-0055/T-0056).
// O pacote só do app continua possível: node publicar.mjs C:\Users\User\Documents\VALORUM\publicar\valorum-ba97dd5 A-0005
const PKG=path.resolve(process.argv[2]||'C:\\Users\\User\\Documents\\VALORUM\\publicar\\site-aac01bc');
const PEDIDO=process.argv[3]||'A-0021';
const REPORT=path.resolve(HERE,'../08_QUALIDADE/teste-real/saida/resultado-real.md');
const LOGF=path.join(HERE,'PUBLICACAO.md');
const SITE='https://www.valorumdash.com.br';
const stop=m=>{console.log('\nPAREI: '+m+'\nNada foi publicado.');process.exit(1);};
const ask=q=>new Promise(r=>{const rl=readline.createInterface({input:process.stdin,output:process.stdout});rl.question(q,a=>{rl.close();r(a.trim());});});
const vercel=(args,{capture=false}={})=>spawnSync('npx --yes vercel@latest '+args,{cwd:PKG,shell:true,encoding:'utf8',stdio:capture?['inherit','pipe','inherit']:'inherit'});
const note=t=>fs.appendFileSync(LOGF,`- ${new Date().toISOString()} · ${t}\n`);

if(!process.stdin.isTTY)stop('rode este comando direto no seu terminal.');
if(spawnSync(process.execPath,[OPS,'aprovacao','status',PEDIDO],{stdio:'pipe'}).status!==0)stop(`o pedido ${PEDIDO} ainda não está aprovado. Registre a sua decisão neste terminal e rode de novo.`);
if(!fs.existsSync(path.join(PKG,'.vercel','output','config.json')))stop('pacote não encontrado em '+PKG);
// Página de vendas: a publicação fica bloqueada enquanto houver pendência legal marcada (data-pendente).
const legalPages=['index.html','privacidade.html'].map(f=>path.join(PKG,'.vercel','output','static',f)).filter(f=>fs.existsSync(f));
if(fs.existsSync(path.join(PKG,'.vercel','output','static','login.html'))&&legalPages.some(f=>/data-pendente=/.test(fs.readFileSync(f,'utf8'))))stop('a página de vendas ainda tem pendências legais (veja os campos "a informar" e "Pendente" no rodapé e na política de privacidade).');
if(PEDIDO==='A-0005'&&!PKG.endsWith('valorum-ba97dd5'))stop('o pedido A-0005 autoriza só o pacote valorum-ba97dd5.');
if(PEDIDO==='A-0021'&&!PKG.endsWith('site-aac01bc'))stop('o pedido A-0021 autoriza só o pacote site-aac01bc.');
if(PKG.endsWith('site-aac01bc')&&PEDIDO!=='A-0021')stop('o pacote site-aac01bc só pode ser publicado com o pedido A-0021.');
if(PEDIDO==='A-0020'&&!PKG.endsWith('site-2a2e7e0'))stop('o pedido A-0020 autoriza só o pacote site-2a2e7e0.');
if(PKG.endsWith('site-2a2e7e0')&&PEDIDO!=='A-0020')stop('o pacote site-2a2e7e0 só pode ser publicado com o pedido A-0020.');
if(PEDIDO==='A-0019'&&!PKG.endsWith('site-ecb8615-v4'))stop('o pedido A-0019 autoriza só o pacote site-ecb8615-v4.');
if(PEDIDO==='A-0009'&&!PKG.endsWith('site-ecb8615-v2'))stop('o pedido A-0009 autoriza só o pacote site-ecb8615-v2.');
if(PEDIDO==='A-0008'&&!PKG.endsWith('site-ecb8615'))stop('o pedido A-0008 autoriza só o pacote site-ecb8615.');
if(PEDIDO==='A-0007'&&!PKG.endsWith('site-03c57b5'))stop('o pedido A-0007 autoriza só o pacote site-03c57b5.');
if(PEDIDO==='A-0006'&&!PKG.endsWith('site-a914ea0-v3'))stop('o pedido A-0006 autoriza só o pacote site-a914ea0-v3.');
const APPHTML=fs.existsSync(path.join(PKG,'.vercel','output','static','login.html'))?'login.html':'index.html';
const APPPATH=APPHTML==='login.html'?'/login':'/';
if(!fs.existsSync(REPORT))stop('não achei o resultado do teste de migração. Rode antes o teste com a 2ª conta.');
const rep=fs.readFileSync(REPORT,'utf8');
if(!/^- OK — Dados do site atual foram migrados/m.test(rep))stop('o último teste não conferiu a migração. Rode o teste com a 2ª conta de teste, que tem dados do site atual.');
const bad=rep.split('\n').filter(l=>/^- (FALHOU|NAO EXECUTADO)/.test(l)&&!l.includes('Cotações da B3'));
if(bad.length)stop('o último teste teve falhas:\n'+bad.join('\n'));
if(!fs.existsSync(LOGF))fs.writeFileSync(LOGF,'# Publicações do Valorum\n\n');

console.log('Teste de migração: aprovado. Pedido '+PEDIDO+': aprovado.\n');
if((await ask('Você exportou as tabelas valorum_documents e valorum_profiles em CSV e guardou os arquivos? Digite SIM: ')).toUpperCase()!=='SIM')stop('exporte as tabelas antes de publicar (Table Editor > tabela > Export > Export table as CSV).');

console.log('\n1/3 Login na Vercel (se pedir, siga as instruções e entre com a sua conta).');
if(vercel('whoami').status!==0&&vercel('login').status!==0)stop('o login na Vercel não foi concluído.');
if(!fs.existsSync(path.join(PKG,'.vercel','project.json'))){
  console.log('\nLigando o pacote ao projeto valorum-dash.');
  if(vercel('link --yes --project valorum-dash').status!==0){console.log('Escolha o projeto valorum-dash nas perguntas abaixo.');if(vercel('link').status!==0)stop('não foi possível ligar ao projeto valorum-dash.');}
}
const proj=JSON.parse(fs.readFileSync(path.join(PKG,'.vercel','project.json'),'utf8'));
console.log('\n2/3 Gerando a prévia (endereço próprio; o site não muda).');
const pre=vercel('deploy --prebuilt',{capture:true});
const url=(pre.stdout||'').match(/https:\/\/\S+\.vercel\.app/)?.[0];
if(pre.status!==0||!url)stop('a prévia não foi gerada.');
note(`prévia gerada: ${url} (projeto ${proj.projectId})`);
console.log(APPPATH==='/login'?`\nPrévia: ${url}\nAbra no navegador: a página de vendas deve aparecer, e o botão Entrar deve abrir a tela de login (${url}/login).`:`\nPrévia: ${url}\nAbra no navegador e confira se a tela de login aparece com o visual do Valorum.`);
console.log('Não entre com conta de cliente na prévia: as cotações da B3 só funcionam no endereço oficial.');
if(await ask('\n3/3 Digite PUBLICAR para colocar esta versão no ar em www.valorumdash.com.br (ENTER para parar): ')!=='PUBLICAR'){note('parado antes de publicar');stop('você parou antes de publicar.');}
const prod=vercel('deploy --prebuilt --prod',{capture:true});
if(prod.status!==0)stop('a Vercel recusou a publicação.');
note('publicado em produção: '+((prod.stdout||'').match(/https:\/\/\S+/)?.[0]??'(sem endereço na saída)'));

// Conferência: o site passou a servir o pacote novo, com os cabeçalhos de segurança?
const want=fs.readFileSync(path.join(PKG,'.vercel','output','static',APPHTML),'utf8').match(/assets\/index-[^"]+\.js/)[0];
let okSite=false,csp=false;
for(let i=0;i<12&&!okSite;i++){try{const r=await fetch(SITE+APPPATH+'?v='+Date.now(),{cache:'no-store'});okSite=(await r.text()).includes(want);csp=!!r.headers.get('content-security-policy');}catch{}if(!okSite)await new Promise(r=>setTimeout(r,5000));}
note(`conferência: site serve ${want}: ${okSite?'sim':'NÃO'}; cabeçalho CSP: ${csp?'sim':'NÃO'}`);
console.log(okSite?`\nPRONTO: www.valorumdash.com.br já serve a versão nova${csp?'':' (ATENÇÃO: sem o cabeçalho de segurança CSP)'}.`:'\nATENÇÃO: a publicação terminou, mas o site ainda não mostra a versão nova. Avise a Diretoria.');
console.log('Registro: '+LOGF);
