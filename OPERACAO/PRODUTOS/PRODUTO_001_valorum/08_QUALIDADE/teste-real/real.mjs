// Teste da versão candidata contra o Supabase REAL, só com uma conta de teste nova.
// Uso (no terminal do humano): node real.mjs <pasta do app> <pasta do build> <pasta de saída> <pedido A-xxxx>
// Ensaio sem servidor real:    node real.mjs <app> <build> <saída> --simular
// A senha é digitada aqui, fica só na memória e não é gravada. O site no ar não é acessado: o endereço
// www.valorumdash.com.br é atendido pelos arquivos locais, para testar com a origem verdadeira.
import {createRequire} from 'node:module';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import readline from 'node:readline';
import fs from 'node:fs';
import path from 'node:path';
const [appArg,distArg,outArg,mode]=process.argv.slice(2);
if(!mode){console.log('Uso: node real.mjs <app> <build> <saída> <A-xxxx | --simular>');process.exit(1);}
const FAKE=mode==='--simular',DIST=path.resolve(distArg),OUT=path.resolve(outArg),SHOTS=path.join(OUT,'shots');
if(!fs.existsSync(path.join(DIST,'index.html'))){console.log('Build não encontrado: '+DIST);process.exit(1);}
const OPS=fileURLToPath(new URL('../../../../ops.mjs',import.meta.url));
if(!FAKE){
  if(!/^A-\d{4}$/.test(mode)){console.log('Informe o número do pedido, por exemplo A-0004.');process.exit(1);}
  try{execFileSync(process.execPath,[OPS,'aprovacao','status',mode],{stdio:'pipe'});}catch{console.log(`O pedido ${mode} ainda não está aprovado. Registre a sua decisão neste terminal e rode de novo.`);process.exit(1);}
}
fs.mkdirSync(SHOTS,{recursive:true});
const {chromium}=createRequire(path.resolve(appArg)+path.sep+'package.json')('@playwright/test');
const SITE='https://www.valorumdash.com.br',SUPA='https://eqhmitxvysklellagjuv.supabase.co',KEY='sb_publishable_624OTdkbXnkJvujL5wERmQ_USfNt82m';
// Site montado (página de vendas em /, app em /login): o teste usa o app em /login.
const APP_PATH=fs.existsSync(path.join(DIST,'login.html'))?'/login':'/';
const stop=m=>{console.log('\nPAREI: '+m);process.exit(1);};
const ok=(v,m)=>{if(!v)throw Error(m);};

// ---------- servidor simulado (só no ensaio) ----------
const fk={id:'u-teste',email:'teste@example.test',password:'abc12345',meta:{},docs:new Map(),created:process.env.SIM_ANTIGA?'2026-01-01T00:00:00Z':new Date().toISOString(),role:process.env.SIM_ADMIN?'admin':'member'};
const b64=o=>Buffer.from(JSON.stringify(o)).toString('base64url');
const fkUser=()=>({id:fk.id,aud:'authenticated',role:'authenticated',email:fk.email,email_confirmed_at:fk.created,app_metadata:{},user_metadata:fk.meta,created_at:fk.created});
function fakeApi(m,url,body,accept=''){
  const u=new URL(url),q=k=>u.searchParams.get(k)?.replace(/^eq\./,'');
  if(u.pathname==='/auth/v1/token'){if(body.password!==undefined&&body.password!==fk.password)return [400,{error_code:'invalid_credentials'}];const exp=Math.floor(Date.now()/1000)+3600;return [200,{access_token:b64({alg:'HS256'})+'.'+b64({sub:fk.id,exp})+'.x',token_type:'bearer',expires_in:3600,expires_at:exp,refresh_token:'r',user:fkUser()}];}
  if(u.pathname==='/auth/v1/user'){if(m==='PUT')fk.meta={...fk.meta,...body.data};return [200,fkUser()];}
  if(u.pathname==='/auth/v1/logout')return [200,{}];
  if(u.pathname==='/rest/v1/valorum_profiles'){const r={user_id:fk.id,email:fk.email,username:'teste',role:fk.role,enabled:true,registration_source:'invitation',access_type:'invitation'};return [200,accept.includes('pgrst.object')?r:[r]];}
  if(u.pathname==='/functions/v1/valorum-b3')return [200,{ticker:body.ticker,source:'B3',events:[],fetchedAt:new Date().toISOString(),latestDataCom:'2026-11-18'}];
  if(u.pathname==='/rest/v1/valorum_documents'){
    if(m==='GET')return [200,[...fk.docs.values()].filter(d=>(!q('kind')||d.kind===q('kind'))&&(!q('month_key')||d.month_key===q('month_key')))];
    if(m==='POST'){const k=body.kind+'/'+body.month_key;if(fk.docs.has(k))return [409,{code:'23505'}];fk.docs.set(k,body);return [201,[body]];}
    const k=q('kind')+'/'+q('month_key'),d=fk.docs.get(k);if(!d||(q('updated_at')&&d.updated_at!==q('updated_at')))return [200,[]];fk.docs.set(k,{...d,...body});return [200,[fk.docs.get(k)]];
  }
  return [404,{}];
}

// ---------- perguntas ----------
function ask(q,hidden=false){return new Promise(res=>{const rl=readline.createInterface({input:process.stdin,output:process.stdout,terminal:true});rl.question(q,a=>{rl.close();if(hidden)process.stdout.write('\n');res(a);});if(hidden)rl._writeToOutput=()=>{};});}
let email=fk.email,password=fk.password;
if(!FAKE){
  if(!process.stdin.isTTY)stop('rode este comando direto no seu terminal, para digitar a senha.');
  email=(await ask('E-mail da CONTA DE TESTE: ')).trim().toLowerCase();password=await ask('Senha da conta de teste (não aparece ao digitar): ',true);
}

// ---------- ensaio da migração: SIM_LEGADO=<pasta com o pacote do site no ar> ----------
if(FAKE&&process.env.SIM_LEGADO){
  const LEG=path.resolve(process.env.SIM_LEGADO),br=await (createRequire(path.resolve(appArg)+path.sep+'package.json')('@playwright/test')).chromium.launch({channel:'msedge',headless:true});
  const ctx=await br.newContext({locale:'pt-BR',timezoneId:'America/Sao_Paulo',serviceWorkers:'block',viewport:{width:1360,height:900}});
  await ctx.route('**/*',async r=>{const q=r.request(),url=q.url();
    if(url.startsWith(SITE+'/')){let f=path.join(LEG,decodeURIComponent(new URL(url).pathname));if(!f.startsWith(LEG)||!fs.existsSync(f)||fs.statSync(f).isDirectory())f=path.join(LEG,'index.html');return r.fulfill({status:200,contentType:({'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml'})[path.extname(f)]??'application/octet-stream',body:fs.readFileSync(f)});}
    if(url.startsWith(SUPA+'/')){const cors={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'};if(q.method()==='OPTIONS')return r.fulfill({status:204,headers:cors});const [st,b]=fakeApi(q.method(),url,JSON.parse(q.postData()||'{}'),q.headers().accept);return r.fulfill({status:st,headers:{...cors,'content-type':'application/json'},body:JSON.stringify(b)});}
    return r.abort();});
  const p=await ctx.newPage();p.setDefaultTimeout(15000);
  try{
    await p.goto(SITE+'/');await p.getByLabel('E-mail').fill(fk.email);await p.locator('input[type=password]').first().fill(fk.password);await p.locator('form button[type=submit]').click();
    await p.getByRole('navigation',{name:'Seções principais'}).waitFor({timeout:30000});
    await p.locator('select[aria-label="Mês de referência"]').selectOption({label:'Outubro'});
    await p.getByRole('button',{name:'Registrar receita',exact:true}).click();const d=p.getByRole('dialog');await d.getByLabel(/^Valor/).fill('777');await d.getByLabel('Descrição').fill('MigracaoTeste');await d.getByRole('button',{name:'Salvar lançamento',exact:true}).click();
    const e=Date.now()+30000;while(Date.now()<e&&!JSON.stringify([...fk.docs.values()]).includes('MigracaoTeste'))await p.waitForTimeout(300);
    if(!JSON.stringify([...fk.docs.values()]).includes('MigracaoTeste'))throw Error('o site antigo não gravou na nuvem simulada');
  }catch(e){await p.screenshot({path:path.join(SHOTS,'legado.png')});stop('ensaio do site antigo: '+e.message.split('\n')[0]);}
  await br.close();console.log('Site antigo gravou '+fk.docs.size+' registro(s) sem cifra no servidor simulado.');
}

// ---------- conferência da conta, antes de abrir o app ----------
let token='';
async function api(m,p,body){
  if(FAKE){const [s,b]=fakeApi(m,SUPA+p,body);return {status:s,body:b};}
  const r=await fetch(SUPA+p,{method:m,headers:{apikey:KEY,'content-type':'application/json',...(token?{authorization:'Bearer '+token}:{})},body:body?JSON.stringify(body):undefined,signal:AbortSignal.timeout(20000)});
  const t=await r.text();let b=null;try{b=JSON.parse(t);}catch{}return {status:r.status,body:b};
}
const auth=await api('POST','/auth/v1/token?grant_type=password',{email,password});
if(auth.status!==200)stop(`o login foi recusado (${auth.status} ${auth.body?.error_code??''}). Confira e-mail e senha.`);
token=auth.body.access_token;const user=auth.body.user,uid=user.id;
if(user.email?.toLowerCase()!==email)stop('o servidor devolveu outra conta.');
const prof=await api('GET',`/rest/v1/valorum_profiles?select=user_id,username,role,enabled&user_id=eq.${uid}`);
if(prof.status!==200)stop(`não consegui ler o perfil (${prof.status}).`);
const pf=prof.body[0];
if(!pf)stop('a conta ainda não foi aprovada no Valorum. Aprove o acesso dela pelo site e rode de novo.');
if(pf.role==='admin')stop('esta conta é de administrador. Use uma conta comum, criada só para o teste.');
if(!pf.enabled||!pf.username)stop('a conta ainda não concluiu o cadastro. Entre uma vez no site, escolha o nome de usuário e rode de novo.');
const ledger=path.join(OUT,'contas-de-teste.json'),known=fs.existsSync(ledger)?JSON.parse(fs.readFileSync(ledger,'utf8')):[],hash=createHash('sha256').update(uid).digest('hex');
const again=known.includes(hash);
if(!again){
  if(!(Date.now()-Date.parse(user.created_at)<7*864e5))stop('esta conta foi criada há mais de 7 dias. Para não atingir uma conta real, use uma conta nova.');
  if(user.user_metadata?.valorum_keyring)stop('esta conta já tem chave de criptografia que não foi criada por este teste.');
}
const docs=async()=>{const r=await api('GET',`/rest/v1/valorum_documents?select=kind,month_key,payload,updated_at&user_id=eq.${uid}&limit=500`);ok(r.status===200,'leitura dos documentos: '+r.status);return r.body;};
const first=!user.user_metadata?.valorum_keyring,before=await docs();
console.log(`\nConta conferida: papel "${pf.role}", criada em ${user.created_at.slice(0,10)}, ${before.length} registro(s) na nuvem${again?', já usada neste teste':''}.`);
// Teste da migração: sem a receita MigracaoTeste salva na nuvem pelo site atual, não há o que migrar.
// Para antes de criar a chave, assim a conta continua servindo depois que a receita for salva.
if(first&&!process.env.SEM_MIGRACAO&&!JSON.stringify(before.filter(d=>d.payload?.valorum_e2ee!==1)).includes('MigracaoTeste'))
  stop('a receita MigracaoTeste não está na nuvem desta conta, então não há dado do site atual para migrar.\n'+
    'No site atual, entre com esta conta, registre em Outubro de 2026 uma receita com a descrição MigracaoTeste\n'+
    'e confira em OUTRO navegador (ou janela anônima), entrando com a mesma conta, se ela aparece. Depois rode de novo.\n'+
    'Esta conta não foi alterada.');
console.log('O teste vai cifrar os dados desta conta. Depois disso ela não abre mais no site atual.');
if(!FAKE&&(await ask('Digite TESTE para continuar: ')).trim()!=='TESTE')stop('cancelado por você. Nada foi gravado.');
if(!again)fs.writeFileSync(ledger,JSON.stringify([...known,hash]));

// ---------- navegador, com lista fechada de chamadas ----------
const TYPES={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.json':'application/json','.woff2':'font/woff2','.webmanifest':'application/manifest+json'};
const blocked=[],sent=[],failures=[],statuses={},results=[];
function allowed(q){
  const u=new URL(q.url()),m=q.method();let b={};try{b=JSON.parse(q.postData()||'{}');}catch{return false;}
  if(u.pathname==='/auth/v1/token')return m==='POST'&&(u.searchParams.get('grant_type')==='refresh_token'||b.email?.toLowerCase()===email);
  if(u.pathname==='/auth/v1/user')return m==='GET'||(m==='PUT'&&Object.keys(b).every(k=>['data','code_challenge','code_challenge_method'].includes(k))&&Object.keys(b.data??{}).every(k=>['valorum_keyring','valorum_e2ee_state'].includes(k)));
  if(u.pathname==='/auth/v1/logout')return m==='POST'&&u.searchParams.get('scope')==='local';
  if(u.pathname==='/rest/v1/valorum_profiles')return m==='GET'&&u.searchParams.get('user_id')==='eq.'+uid;
  if(u.pathname==='/rest/v1/valorum_documents')return ['GET','POST','PATCH'].includes(m)&&u.searchParams.get('user_id')==='eq.'+uid&&(b.user_id===undefined||b.user_id===uid);
  return u.pathname==='/functions/v1/valorum-b3'&&m==='POST';
}
const browser=await chromium.launch({channel:'msedge',headless:true});
async function device(){
  const ctx=await browser.newContext({locale:'pt-BR',timezoneId:'America/Sao_Paulo',serviceWorkers:'block',viewport:{width:1360,height:900}});
  await ctx.route('**/*',async r=>{
    const q=r.request(),url=q.url();
    if(url.startsWith(SITE+'/')){const pn=new URL(url).pathname;let f=path.join(DIST,pn===APP_PATH&&APP_PATH!=='/'?'login.html':decodeURIComponent(pn));if(!f.startsWith(DIST)||!fs.existsSync(f)||fs.statSync(f).isDirectory())f=path.join(DIST,'index.html');return r.fulfill({status:200,contentType:TYPES[path.extname(f)]??'application/octet-stream',body:fs.readFileSync(f)});}
    if(url.startsWith('data:')||url.startsWith('blob:'))return r.continue();
    if(url.startsWith(SUPA+'/')){
      const cors={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'};
      if(q.method()==='OPTIONS')return FAKE?r.fulfill({status:204,headers:cors}):r.continue();
      if(allowed(q)){if(q.method()!=='GET'&&!url.includes('/token'))sent.push(q.postData()??'');
        if(!FAKE)return r.continue();
        const [s,b]=fakeApi(q.method(),url,JSON.parse(q.postData()||'{}'),q.headers().accept);return r.fulfill({status:s,headers:{...cors,'content-type':'application/json'},body:JSON.stringify(b)});}
    }
    blocked.push(q.method()+' '+url.split('?')[0]);return r.abort();
  });
  const p=await ctx.newPage();p.setDefaultTimeout(15000);
  p.on('pageerror',e=>failures.push(e.message));p.on('dialog',d=>d.accept());
  p.on('response',r=>{if(r.url().startsWith(SUPA)){const k=`${r.request().method()} ${new URL(r.url()).pathname} ${r.status()}`;statuses[k]=(statuses[k]??0)+1;}});
  p.on('requestfailed',r=>{if(r.url().startsWith(SUPA)){const k=`${r.method()} ${new URL(r.url()).pathname} ${r.failure()?.errorText}`;statuses[k]=(statuses[k]??0)+1;}});
  return p;
}
const btn=(p,name)=>p.getByRole('button',{name,exact:true}),dlg=p=>p.getByRole('dialog');
const text=async p=>(await p.locator('body').innerText()).replace(/\u00a0/g,' ');
const until=async(f,m,t=25000)=>{const e=Date.now()+t;while(Date.now()<e){if(await f())return;await new Promise(r=>setTimeout(r,250));}throw Error(m);};
const has=(p,s,t)=>until(async()=>{const x=await text(p);return typeof s==='string'?x.includes(s):s.test(x);},'não apareceu na tela: '+s,t);
const nav=(p,s)=>p.getByRole('navigation',{name:'Seções principais'}).getByRole('button',{name:s,exact:true}).click();
const sync=async p=>{await p.locator('.v-sync').click();await p.waitForTimeout(300);await synced(p);};
const synced=p=>until(async()=>(await p.locator('.v-footer button').innerText()).includes('Dados salvos neste dispositivo')&&!(await p.locator('.v-sync').innerText()).includes('Sincronizando'),'não sincronizou',30000);
let recovery='';
async function login(p,isFirst){
  await p.goto(SITE+APP_PATH);await p.getByLabel('E-mail').fill(email);await p.locator('input[autocomplete="current-password"]').fill(password);await p.locator('form button[type=submit]').click();
  if(isFirst){await p.getByRole('heading',{name:'Guarde seu código de recuperação'}).waitFor({timeout:40000});recovery=(await p.locator('.recovery-code').innerText()).trim();await p.getByLabel(/4 últimos caracteres/).fill(recovery.replace(/-/g,'').slice(-4));await btn(p,'Guardei o código, continuar').click();}
  await p.getByRole('navigation',{name:'Seções principais'}).waitFor({timeout:40000});
  // Aparelho novo: espera baixar o que já está na nuvem antes de lançar (lançar antes vira conflito, por proteção).
  await synced(p);
  await p.locator('select[aria-label="Mês de referência"]').selectOption({label:'Outubro'});
}
async function quick(p,kind,value,desc){await btn(p,kind==='income'?'Registrar receita':'Registrar despesa').click();await dlg(p).getByLabel(/^Valor/).fill(String(value));await dlg(p).getByLabel('Descrição').fill(desc);await btn(dlg(p),'Salvar lançamento').click();await dlg(p).waitFor({state:'detached'});}
let page=null,halt=false,n=0;
async function check(label,f,critical=false){
  if(halt){results.push(['NAO EXECUTADO',label]);console.log('NAO EXECUTADO  '+label);return;}
  try{const note=await f();results.push(['OK',label,note]);console.log('OK      '+label+(note?' — '+note:''));}
  catch(e){results.push(['FALHOU',label,e.message.split('\n')[0]]);console.log('FALHOU  '+label+' — '+e.message.split('\n')[0]);await page?.screenshot({path:path.join(SHOTS,`falha-${++n}.png`)}).catch(()=>{});if(critical)halt=true;await page?.keyboard.press('Escape').catch(()=>{});}
}
const tag=Date.now().toString(36).slice(-5),W=k=>`Ficticio${k}${tag}`;
const REPORT=path.join(OUT,FAKE?'ensaio.md':'resultado-real.md');
async function finish(){
  const c=s=>results.filter(r=>r[0]===s).length;
  const clean=s=>String(s??'').split(email).join('[e-mail]').split(uid).join('[conta]');
  const md=`# Teste com servidor ${FAKE?'SIMULADO (ensaio)':'real'}\n\n${new Date().toISOString()} · ${c('OK')} OK, ${c('FALHOU')} falharam, ${c('NAO EXECUTADO')} não executados\n\n${results.map(r=>`- ${r[0]} — ${clean(r[1])}${r[2]?': '+clean(r[2]):''}`).join('\n')}\n\n## Respostas do servidor\n${Object.entries(statuses).map(([k,v])=>`- ${k}: ${v}`).join('\n')}\n\n## Chamadas bloqueadas\n${[...new Set(blocked)].map(x=>'- '+x).join('\n')||'- nenhuma'}\n`;
  fs.writeFileSync(REPORT,md);
  console.log(`\n${c('OK')} OK, ${c('FALHOU')} falharam, ${c('NAO EXECUTADO')} não executados. Relatório: ${REPORT}`);
}
const guard=setTimeout(async()=>{console.log('TEMPO ESGOTADO');await finish();process.exit(2);},240000);

// ---------- roteiro ----------
const a=await device();page=a;
await check(first?'Primeiro login cria a chave e mostra o código de recuperação':'Login com a chave já existente',()=>login(a,first),true);
const legacy=before.filter(d=>d.payload?.valorum_e2ee!==1),hasMark=JSON.stringify(legacy).includes('MigracaoTeste');
if(legacy.length)await check('Dados do site atual foram migrados: aparecem e ficam cifrados na nuvem',async()=>{
  if(hasMark)await has(a,'MigracaoTeste');
  await sync(a);const d=await docs(),open=d.filter(x=>x.payload?.valorum_e2ee!==1);
  ok(!open.length,open.length+' registro(s) ainda sem cifra');ok(d.length>=before.length,`eram ${before.length} registros, ficaram ${d.length}`);
  ok(!JSON.stringify(d).includes('MigracaoTeste'),'texto legível na nuvem');
  return `${legacy.length} registro(s) sem cifra migrados${hasMark?', MigracaoTeste visível':' (sem a marca MigracaoTeste para conferir na tela)'}`;},true);
await check('Registrar receita e despesa e sincronizar',async()=>{await quick(a,'income',5000,W('Receita'));await quick(a,'expense',1200,W('Despesa'));await sync(a);},true);
await check('Na nuvem, todos os registros estão cifrados',async()=>{const d=await docs();ok(d.length,'nenhum registro na nuvem');const open=d.filter(x=>x.payload?.valorum_e2ee!==1);ok(!open.length,open.length+' registro(s) legível(is)');ok(!JSON.stringify(d).includes('Ficticio'),'descrição legível na nuvem');return d.length+' registros';});
const b=await device();
await check('Segundo aparelho entra com a mesma senha e vê os dados',async()=>{page=b;await login(b,false);await has(b,W('Receita'));},true);
await check('Despesa feita no segundo aparelho chega ao primeiro',async()=>{await quick(b,'expense',300,W('Outro'));await sync(b);page=a;await sync(a);await has(a,W('Outro'));});
await check('Sem internet: guarda no aparelho e envia ao voltar',async()=>{await a.context().setOffline(true);await has(a,'Offline');await quick(a,'expense',50,W('SemRede'));await a.context().setOffline(false);await a.waitForTimeout(1000);await sync(a);page=b;await sync(b);await has(b,W('SemRede'));});
await check('Edição ao mesmo tempo vira conflito e nada se perde calado',async()=>{page=b;await b.context().setOffline(true);await quick(b,'expense',11,W('ConfB'));await quick(a,'expense',22,W('ConfA'));await sync(a);await b.context().setOffline(false);await has(b,'Existem alterações em outro dispositivo para revisar.',30000);await btn(b,'Revisar').click();await btn(b,'Usar versão da nuvem').click();await has(b,'Versão da nuvem carregada');await b.keyboard.press('Escape');await has(b,W('ConfA'));});
await check('Sair e entrar de novo mantém os dados',async()=>{page=a;await login(a,false);await has(a,W('Receita'));});
await check('Cotações da B3 respondem',async()=>{page=a;await nav(a,'Patrimônio');await btn(a.getByRole('navigation',{name:'Seções de investimentos'}),'Ações').click();await btn(a,'+ Cadastrar investimento').click();const f=a.locator('form.investment-panel');
  const t0=Date.now(),end=new Promise(res=>{const done=(how,r)=>res({how,ms:Date.now()-t0,status:r.status?.(),err:r.failure?.()?.errorText});a.on('response',r=>{if(r.url().includes('/valorum-b3')&&r.request().method()==='POST')done('resposta',r);});a.on('requestfailed',r=>{if(r.url().includes('/valorum-b3')&&r.method()==='POST')done('falha',r);});setTimeout(()=>res({how:'sem retorno',ms:Date.now()-t0}),50000);});
  await f.getByLabel('Nome / descrição').fill('Ação de teste');await f.getByLabel('Ticker').fill('TAEE11');const r=await end;await a.waitForTimeout(1500);const msg=(await a.locator('.investment-b3').innerText().catch(()=>'')).replace(/\s+/g,' ');await a.screenshot({path:path.join(SHOTS,'b3.png'),fullPage:true});
  const info=`${r.how} ${r.status??r.err??''} em ${(r.ms/1000).toFixed(1)} s; tela: ${msg}`;ok(r.how==='resposta'&&r.status===200&&msg.includes('B3 ·'),info);return info;});
await check('Nada legível saiu do aparelho',async()=>{const all=sent.join('\n');ok(!all.includes('Ficticio')&&!all.includes(password)&&!(recovery&&all.includes(recovery)),'há dado legível nos envios');return sent.length+' envios';});
await check('Nenhuma chamada fora da lista permitida',async()=>ok(!blocked.length,[...new Set(blocked)].join(', ')));
await check('Sem erro de JavaScript',async()=>ok(!failures.length,[...new Set(failures)].slice(0,3).join(' | ')));
clearTimeout(guard);await finish();await browser.close();
await api('POST','/auth/v1/logout?scope=local').catch(()=>{});
process.exit(results.some(r=>r[0]!=='OK')?1:0);
