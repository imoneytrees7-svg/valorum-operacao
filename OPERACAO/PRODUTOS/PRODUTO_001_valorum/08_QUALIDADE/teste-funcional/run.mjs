// Teste funcional do Valorum integrado em navegador real (Edge headless), com Supabase FALSO.
// Uso: node run.mjs <pasta do app> <pasta do build> <pasta de saida> [suites...]
// Build antes: npx --no-install vite build --outDir <pasta do build> --emptyOutDir (na pasta do app)
// Todo pedido que não seja o servidor local ou o Supabase falso é abortado e registrado.
import {createRequire} from 'node:module';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
const [appArg,distArg,outArg,...only]=process.argv.slice(2);
if(!outArg){console.log('Uso: node run.mjs <app> <build> <saida> [suites...]');process.exit(1);}
const APP=path.resolve(appArg)+path.sep;
const {chromium}=createRequire(APP+'package.json')('@playwright/test');
const HERE=path.resolve(outArg);
const DIST=path.resolve(distArg),SHOTS=path.join(HERE,'shots');fs.mkdirSync(SHOTS,{recursive:true});
const SUPA='https://eqhmitxvysklellagjuv.supabase.co';
// APP_PATH=/login: site montado (página de vendas em /, app em /login.html servido como /login).
const APP_PATH=process.env.APP_PATH||'/';

const TYPES={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.json':'application/json','.webmanifest':'application/manifest+json'};
const server=http.createServer((q,s)=>{const p=decodeURIComponent(new URL(q.url,'http://x').pathname);let f=path.join(DIST,p==='/login'&&fs.existsSync(path.join(DIST,'login.html'))?'login.html':p);if(!f.startsWith(DIST)||!fs.existsSync(f)||fs.statSync(f).isDirectory())f=path.join(DIST,'index.html');s.writeHead(200,{'content-type':TYPES[path.extname(f)]??'application/octet-stream'});fs.createReadStream(f).pipe(s);});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const BASE='http://127.0.0.1:'+server.address().port+'/';

// ---------- Supabase falso ----------
const b64=o=>Buffer.from(JSON.stringify(o)).toString('base64url');
function backend(id){
  const st={id:'u-'+id,email:id+'@example.test',password:'abc1234',meta:{},docs:new Map(),bodies:[],external:[],b3:'ok',hook:null};
  const user=()=>({id:st.id,aud:'authenticated',role:'authenticated',email:st.email,email_confirmed_at:'2026-01-01T00:00:00Z',app_metadata:{},user_metadata:st.meta,created_at:'2026-01-01T00:00:00Z'});
  const session=()=>{const exp=Math.floor(Date.now()/1000)+3600;return {access_token:b64({alg:'HS256',typ:'JWT'})+'.'+b64({sub:st.id,exp,role:'authenticated'})+'.x',token_type:'bearer',expires_in:3600,expires_at:exp,refresh_token:'r',user:user()};};
  st.handle=async route=>{
    const q=route.request(),u=new URL(q.url()),m=q.method();
    const cors={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'};
    const send=(status,body)=>route.fulfill({status,headers:{...cors,'content-type':'application/json'},body:JSON.stringify(body)});
    if(m==='OPTIONS')return route.fulfill({status:204,headers:cors});
    const raw=q.postData()??'';let body={};try{body=JSON.parse(raw||'{}');}catch{}
    const eq=k=>{const v=u.searchParams.get(k);return v?.startsWith('eq.')?v.slice(3):undefined;};
    if(u.pathname==='/auth/v1/token')return body.password===undefined||body.password===st.password?send(200,session()):send(400,{code:'invalid_credentials',error_code:'invalid_credentials',msg:'Invalid login credentials'});
    if(u.pathname==='/auth/v1/user'){if(m==='PUT'){st.bodies.push(raw);if(body.data)st.meta={...st.meta,...body.data};if(body.password)st.password=body.password;}return send(200,user());}
    if(u.pathname==='/auth/v1/logout')return send(204,{});
    if(u.pathname==='/rest/v1/valorum_profiles'){const row={user_id:st.id,email:st.email,username:id,role:'member',enabled:true,registration_source:'invitation',access_type:'invitation'};return send(200,(q.headers().accept??'').includes('pgrst.object')?row:[row]);}
    if(u.pathname==='/rest/v1/valorum_documents'){
      if(m==='GET'){
        let rows=[...st.docs.values()].filter(d=>(!eq('kind')||d.kind===eq('kind'))&&(!eq('month_key')||d.month_key===eq('month_key'))).sort((a,b)=>(a.kind+a.month_key).localeCompare(b.kind+b.month_key));
        if(st.hook)rows=await st.hook(rows,u)??rows;
        const off=Number(u.searchParams.get('offset')??0);return send(200,rows.slice(off,off+500));
      }
      st.bodies.push(raw);
      if(m==='POST'){const k=body.kind+'/'+body.month_key;if(st.docs.has(k))return send(409,{code:'23505'});st.docs.set(k,body);return send(201,[body]);}
      if(m==='PATCH'){const k=eq('kind')+'/'+eq('month_key'),d=st.docs.get(k);if(!d||(eq('updated_at')&&d.updated_at!==eq('updated_at')))return send(200,[]);const n={...d,...body};st.docs.set(k,n);return send(200,[n]);}
    }
    if(u.pathname==='/functions/v1/valorum-b3'){if(st.b3==='down')return send(503,{});return send(200,{ticker:body.ticker,source:'B3',events:[],fetchedAt:new Date().toISOString(),latestDataCom:'2026-11-18'});}
    st.external.push('NAO SIMULADO '+m+' '+u.pathname);return send(404,{});
  };
  return st;
}

// ---------- utilidades ----------
const results=[];
const browser=await chromium.launch({channel:'msedge',headless:true});
const brl=s=>s.replace(/\u00a0/g,' ');
async function device(st,opts={}){
  const ctx=await browser.newContext({baseURL:BASE,locale:'pt-BR',timezoneId:'America/Sao_Paulo',serviceWorkers:'block',viewport:{width:1360,height:900},acceptDownloads:true,...opts});
  // TEMA=escuro: roda tudo com o tema escuro escolhido (o app guarda a escolha em localStorage).
  if(process.env.TEMA==='escuro')await ctx.addInitScript(()=>{try{localStorage.setItem('valorum-tema','escuro');}catch{}});
  await ctx.route('**/*',r=>{const url=r.request().url();if(url.startsWith(BASE)||url.startsWith('data:')||url.startsWith('blob:'))return r.continue();if(url.startsWith(SUPA))return st.handle(r);st.external.push(url);return r.abort();});
  const page=await ctx.newPage();page.setDefaultTimeout(8000);page.errors=[];
  page.on('pageerror',e=>page.errors.push('pageerror: '+e.message));
  page.on('console',m=>{if(m.type()==='error')page.errors.push('console: '+m.text());});
  page.on('dialog',d=>d.accept());
  return page;
}
const text=async p=>brl(await p.locator('body').innerText());
const has=async(p,s,t=8000)=>{const end=Date.now()+t;let last='';while(Date.now()<end){last=await text(p);if(typeof s==='string'?last.includes(s):s.test(last))return;await p.waitForTimeout(100);}throw Error('não apareceu na tela: '+s);};
const until=async(fn,msg,t=10000)=>{const end=Date.now()+t;while(Date.now()<end){if(await fn())return;await new Promise(r=>setTimeout(r,100));}throw Error(msg);};
const ok=(v,msg)=>{if(!v)throw Error(msg);};
const btn=(p,name,exact=true)=>p.getByRole('button',{name,exact});
async function login(p,st,{first=true,password=st.password,onCode}={}){
  await p.goto(APP_PATH);
  await p.getByLabel('E-mail').fill(st.email);await p.locator('input[autocomplete="current-password"]').fill(password);
  await p.locator('form button[type=submit]').click();
  if(first){
    await p.getByRole('heading',{name:'Guarde seu código de recuperação'}).waitFor({timeout:20000});
    const code=(await p.locator('.recovery-code').innerText()).trim();st.recovery=code;if(onCode)await onCode();
    await p.getByLabel(/4 últimos caracteres/).fill(code.replace(/-/g,'').slice(-4));
    await btn(p,'Guardei o código, continuar').click();
  }
  await p.getByRole('navigation',{name:'Seções principais'}).waitFor({timeout:20000});
}
const nav=(p,s)=>p.getByRole('navigation',{name:'Seções principais'}).getByRole('button',{name:s,exact:true}).click();
const refMonth=(p,m)=>p.locator('select[aria-label="Mês de referência"]').selectOption({label:m});
const dlg=p=>p.getByRole('dialog');
async function quick(p,kind,{value,desc,date,category}){
  await btn(p,kind==='income'?'Registrar receita':'Registrar despesa').click();
  await dlg(p).getByLabel(/^Valor/).fill(String(value));await dlg(p).getByLabel('Descrição').fill(desc);
  if(date)await dlg(p).getByLabel('Data').fill(date);if(category)await dlg(p).getByLabel('Categoria').selectOption({label:category});
  await btn(dlg(p),'Salvar lançamento').click();await dlg(p).waitFor({state:'detached'});
}
const sealed=st=>[...st.docs.values()].every(d=>d.payload?.valorum_e2ee===1);
const noPlain=(st,words)=>{const all=st.bodies.join('\n');const leaked=words.filter(w=>all.includes(w));ok(!leaked.length,'dado legível enviado ao servidor: '+leaked.join(', '));};
const synced=(p,st)=>until(async()=>st.docs.size>0&&(await p.locator('.v-footer button').innerText()).includes('Dados salvos neste dispositivo'),'não sincronizou',15000);
const values=p=>p.evaluate(()=>[...document.querySelectorAll('main input')].map(i=>i.value));

// Palavras, valores e rótulos partidos no meio (hífen e barra podem quebrar).
const splitWords=p=>p.evaluate(()=>{const out=[],w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);for(let t;t=w.nextNode();){const e=t.parentElement;if(!e||['SCRIPT','STYLE','OPTION'].includes(e.tagName)||!e.getClientRects().length||e.closest('thead')?.getBoundingClientRect().width<3)continue;for(const m of t.data.matchAll(/(?:R\$[\s\u00a0]*)?[^\s\-\u2013\/]+/g)){const r=document.createRange();r.setStart(t,m.index);r.setEnd(t,m.index+m[0].length);const rs=[...r.getClientRects()].filter(x=>x.width>0);if(rs.length>1&&Math.max(...rs.map(x=>x.top))-Math.min(...rs.map(x=>x.top))>4)out.push(m[0]);}}return [...new Set(out)];});

function suite(name,fn){return {name,fn};}
async function run({name,fn}){
  const st=backend(name.toLowerCase().replace(/[^a-z]/g,'').slice(0,12)),pages=[];let stop=false,n=0;
  const dev=async o=>{const p=await device(st,o);pages.push(p);return p;};
  const check=async(label,f,critical=false)=>{
    if(stop){results.push({suite:name,label,status:'NAO EXECUTADO'});return;}
    try{const note=await f();results.push({suite:name,label,status:'OK',note:note||undefined});}
    catch(e){const shot=`${name}-${++n}.png`.replace(/[^\w.-]/g,'_');for(const p of pages.slice(-1))await p.screenshot({path:path.join(SHOTS,shot)}).catch(()=>{});
      results.push({suite:name,label,status:'FALHOU',erro:e.message.split('\n').slice(0,3).join(' | '),shot});if(critical)stop=true;
      for(const p of pages)await p.keyboard.press('Escape').catch(()=>{});}
  };
  const t=Date.now();
  try{await fn({st,dev,check});}catch(e){results.push({suite:name,label:'execução do roteiro',status:'FALHOU',erro:e.message.slice(0,900)+' '+(e.stack.match(/run\.mjs:\d+/g)||[]).join(' ')});}
  await check('Nenhum acesso externo e nenhuma rota sem simulação',async()=>ok(!st.external.length,[...new Set(st.external)].join(', ')));
  await check('Sem erro de JavaScript na página',async()=>{const e=pages.flatMap(p=>p.errors).filter(x=>!st.expected?.some(r=>r.test(x)));ok(!e.length,[...new Set(e)].slice(0,4).join(' || '));});
  for(const p of pages)await p.context().close();
  results.push({suite:name,label:'tempo',status:'INFO',note:((Date.now()-t)/1000).toFixed(1)+' s'});
}

// ---------- roteiros ----------
const suites=[
suite('Uso diario',async({st,dev,check})=>{
  st.expected=[/status of 400/];
  const p=await dev();
  await check('Senha errada é recusada',async()=>{await p.goto(APP_PATH);await p.getByLabel('E-mail').fill(st.email);await p.locator('input[autocomplete="current-password"]').fill('errada9');await p.locator('form button[type=submit]').click();await has(p,/Invalid login|inválid/i);});
  await check('Login cria a chave e exige confirmar o código de recuperação',()=>login(p,st),true);
  await refMonth(p,'Outubro');
  await check('Registrar receita soma na renda e na sobra',async()=>{await quick(p,'income',{value:5000,desc:'SalarioMarca'});await has(p,'Receita registrada.');await has(p,'R$ 5.000,00');});
  await check('Registrar despesa variável e fixa; sobra = 5000 - 350,75 - 1200',async()=>{await quick(p,'expense',{value:350.75,desc:'MercadoMarca'});await quick(p,'expense',{value:1200,desc:'AluguelMarca',category:'Custo fixo'});await until(async()=>brl(await p.locator('.v-balance-amount strong').innerText())==='R$ 3.449,25','sobra: '+await p.locator('.v-balance-amount strong').innerText());});
  await check('Desfazer remove só o último lançamento',async()=>{await quick(p,'expense',{value:99,desc:'ErradoMarca'});await btn(p,'Desfazer').click();await has(p,'Lançamento desfeito.');await until(async()=>brl(await p.locator('.v-balance-amount strong').innerText())==='R$ 3.449,25','sobra não voltou');});
  await check('Notificações listam as 2 despesas sem marcação de pagamento',async()=>{await p.locator('.v-bell').click();await has(p,'MercadoMarca');await has(p,'AluguelMarca');await p.keyboard.press('Escape');ok((await p.locator('.v-bell b').innerText())==='2','contador '+await p.locator('.v-bell b').innerText());});
  await check('Ocultar valores esconde os totais e volta a mostrar',async()=>{await btn(p.locator('.v-header'),'Ocultar valores').click();ok(!(await text(p)).includes('3.449,25'),'valor ainda visível');await btn(p.locator('.v-header'),'Mostrar valores').click();await has(p,'R$ 3.449,25');});
  await check('Busca (Ctrl+K) encontra o lançamento e abre o mês',async()=>{await p.keyboard.press('Control+k');await p.getByLabel('Buscar páginas e lançamentos').fill('aluguelmarca');await p.keyboard.press('Enter');await has(p,'Outubro de 2026');ok((await values(p)).includes('AluguelMarca'),'linha não está no mês');});
  await check('Marcar como pago muda o devido do bloco',async()=>{const row=p.locator('main tr').filter({has:p.locator('input[value="AluguelMarca"]')});await row.getByTitle('Marcar como pago').click();await has(p,/Tudo pago/i);});
  await check('Editar valor na tabela do mês recalcula',async()=>{const row=p.locator('main tr').filter({has:p.locator('input[value="MercadoMarca"]')});await row.locator('input[type=number]').nth(1).fill('400');await nav(p,'Visão geral');await until(async()=>brl(await p.locator('.v-balance-amount strong').innerText())==='R$ 3.400,00','sobra: '+await p.locator('.v-balance-amount strong').innerText());});
  await check('Consolidado dos meses e Auditoria abrem',async()=>{await nav(p,'Meses');await btn(p,'Consolidado dos meses').click();await has(p,/R\$ 5\.000,00/);await nav(p,'Auditoria');await has(p,'Auditoria e projeções');});
  await check('Ambiente empresarial abre visão e mês',async()=>{await btn(p,'Empresarial').click();await nav(p,'Visão geral');await has(p,'Clareza para o seu negócio');await nav(p,'Meses');await has(p,/Outubro de 2026/);await btn(p,'Pessoal').click();});
  await check('Criar calendário de 2028 e voltar',async()=>{await btn(p,'Criar calendário de 2028').click();await until(async()=>(await p.getByLabel('Ano do calendário').inputValue())==='2028','ano não mudou');await p.getByLabel('Ano do calendário').selectOption('2026');});
  await check('Sincroniza e tudo na nuvem está cifrado',async()=>{await synced(p,st);ok(sealed(st),'documento sem envelope cifrado');noPlain(st,['SalarioMarca','MercadoMarca','AluguelMarca',st.password,st.recovery]);return st.docs.size+' documentos';});
  await check('Acesso offline após recarregar mantém os dados',async()=>{await p.reload();await p.context().setOffline(false);await btn(p,'Acesso offline').click();await p.getByLabel('E-mail').fill(st.email);await p.locator('.password-field input').fill(st.password);await btn(p,'Desbloquear').click();await p.getByRole('navigation',{name:'Seções principais'}).waitFor();await refMonth(p,'Outubro');await nav(p,'Visão geral');await until(async()=>brl(await p.locator('.v-balance-amount strong').innerText())==='R$ 3.400,00','dados não voltaram');st.expected.push(/x^/);});
}),
suite('Cartoes',async({st,dev,check})=>{
  const p=await dev();await check('Login',()=>login(p,st),true);
  await refMonth(p,'Outubro');await nav(p,'Cartões');
  const add=async(name,limit)=>{await p.getByRole('button',{name:/Adicionar cartão|Cadastrar primeiro cartão/}).first().click();await dlg(p).getByLabel('Apelido').fill(name);await dlg(p).getByLabel(/Últimos quatro/).fill('1234');await dlg(p).getByLabel('Limite (R$)').fill(String(limit));await dlg(p).getByLabel('Dia de fechamento').fill('5');await btn(dlg(p),'Salvar cartão').click();await dlg(p).waitFor({state:'detached'});};
  await check('Cadastrar dois cartões',async()=>{await add('Azul',1000);await has(p,'R$ 1.000,00');await add('Dourado',2000);await has(p,'R$ 2.000,00');},true);
  await check('Compra de 3x R$ 100 usa 10% do limite do Azul',async()=>{await btn(p.getByRole('group',{name:'Cartões cadastrados'}),'Azul').click();await btn(p,'Registrar compra').click();await dlg(p).getByLabel(/^Valor/).fill('100');await dlg(p).getByLabel('Descrição').fill('Geladeira');await dlg(p).getByLabel(/Parcelas restantes/).fill('3');await has(p,'Total: R$ 300,00');await btn(dlg(p),'Salvar lançamento').click();await dlg(p).waitFor({state:'detached'});await has(p,'3 parcela(s) restante(s)');await has(p,/10[,.]0+%|10%/);});
  await check('Parcelas aparecem em Novembro (2) e Dezembro (1)',async()=>{await refMonth(p,'Novembro');await btn(p.getByRole('group',{name:'Cartões cadastrados'}),'Azul').click();await has(p,'2 parcela(s) restante(s)');await refMonth(p,'Dezembro');await has(p,'1 parcela(s) restante(s)');});
  await check('Cartão não aparece antes do mês de cadastro (Setembro)',async()=>{await refMonth(p,'Setembro');await has(p,'Um lugar para seus cartões');});
  await check('Compra igual no outro cartão não anula a primeira',async()=>{await refMonth(p,'Outubro');await btn(p.getByRole('group',{name:'Cartões cadastrados'}),'Dourado').click();await btn(p,'Registrar compra').click();await dlg(p).getByLabel(/^Valor/).fill('100');await dlg(p).getByLabel('Descrição').fill('Geladeira');await dlg(p).getByLabel(/Parcelas restantes/).fill('3');await btn(dlg(p),'Salvar lançamento').click();await dlg(p).waitFor({state:'detached'});await refMonth(p,'Novembro');for(const c of ['Azul','Dourado']){await btn(p.getByRole('group',{name:'Cartões cadastrados'}),c).click();await has(p,'2 parcela(s) restante(s)',3000);}});
  await check('Pausar cartão bloqueia novas compras nele',async()=>{await refMonth(p,'Outubro');await btn(p.getByRole('group',{name:'Cartões cadastrados'}),'Azul').click();await btn(p,'Pausar no painel').click();await btn(p,'Retomar no painel').waitFor();ok(await btn(p,'Registrar compra').isDisabled(),'botão de compra ativo');await btn(p,'Retomar no painel').click();await btn(p,'Pausar no painel').waitFor();});
  await check('Dia de fechamento 45 é recusado',async()=>{await btn(p,'Editar cartão').click();await dlg(p).getByLabel('Dia de fechamento').fill('45');await btn(dlg(p),'Salvar cartão').click();await p.waitForTimeout(300);ok(await dlg(p).count(),'aceitou dia 45');await p.keyboard.press('Escape');});
  await check('editar compra parcelada antes de ter cartão corta cartões dos meses seguintes?',async()=>{await refMonth(p,'Setembro');await nav(p,'Meses');const block=p.locator('main div').filter({has:p.getByRole('heading',{name:'Compras parceladas'})}).last();await btn(p.locator('main div.bg-white').filter({has:p.locator('h3',{hasText:'Compras parceladas'})}).last(),'Adicionar linha').click();await p.waitForTimeout(400);await nav(p,'Cartões');await refMonth(p,'Outubro');await has(p,'Azul',3000);});
  await check('compra rápida com data de outro mês preserva a lista de cartões desse mês?',async()=>{
    await refMonth(p,'Novembro');await btn(p.getByRole('group',{name:'Cartões cadastrados'}),'Dourado').click();await btn(p,'Editar cartão').click();await dlg(p).getByLabel('Limite (R$)').fill('9000');await btn(dlg(p),'Salvar cartão').click();await dlg(p).waitFor({state:'detached'});await has(p,'R$ 9.000,00');
    await refMonth(p,'Outubro');await btn(p.getByRole('group',{name:'Cartões cadastrados'}),'Dourado').click();await btn(p,'Registrar compra').click();await dlg(p).getByLabel(/^Valor/).fill('10');await dlg(p).getByLabel('Descrição').fill('Livro');await dlg(p).getByLabel('Data').fill('2026-11-10');await btn(dlg(p),'Salvar lançamento').click();await dlg(p).waitFor({state:'detached'});
    await refMonth(p,'Novembro');await btn(p.getByRole('group',{name:'Cartões cadastrados'}),'Dourado').click();await p.waitForTimeout(300);ok((await text(p)).includes('R$ 9.000,00'),'limite de Novembro voltou de R$ 9.000 para o de Outubro');});
  await check('Sincroniza cifrado',async()=>{await synced(p,st);ok(sealed(st),'sem cifra');noPlain(st,['Geladeira','Dourado']);});
}),
suite('Patrimonio',async({st,dev,check})=>{
  st.expected=[/status of 503/];
  const p=await dev();await check('Login',()=>login(p,st),true);
  await refMonth(p,'Outubro');await nav(p,'Patrimônio');
  const tab=s=>btn(p.getByRole('navigation',{name:'Seções de investimentos'}),s).click();
  const form=p.locator('form.investment-panel');
  const addVar=async(section,name,ticker,q,c,pr)=>{await tab(section);await btn(p,'+ Cadastrar investimento').click();await form.getByLabel('Nome / descrição').fill(name);await form.getByLabel('Ticker').fill(ticker);await form.getByLabel('Quantidade').fill(String(q));await form.getByLabel('Custo médio (R$)').fill(String(c));await form.getByLabel('Cotação (R$)').fill(String(pr));await form.getByLabel('Data da cotação').fill('2026-10-30');};
  await check('Ação: saldo = quantidade × cotação e consulta B3 responde',async()=>{await addVar('Ações','Taesa','TAEE11',100,30,35.5);await has(p,'R$ 3.550,00');await has(p,'18/11/2026');await btn(form,'Salvar posição').click();await has(p,'Resultado não realizado: R$ 550,00');},true);
  await check('B3 fora do ar não impede salvar um FII',async()=>{st.b3='down';await addVar('FIIs','Fundo X','HGLG11',10,150,160);await has(p,'B3 indisponível no momento.');await btn(form,'Salvar posição').click();await has(p,'Fundo X');st.b3='ok';});
  await check('Renda fixa com saldo informado',async()=>{await tab('Renda fixa');await btn(p,'+ Cadastrar investimento').click();await form.getByLabel('Nome / descrição').fill('CDB Banco');await form.getByLabel('Data do saldo informado').fill('2026-10-30');await form.getByLabel('Saldo real informado (R$)').fill('1000');await btn(form,'Salvar posição').click();await has(p,'CDB Banco');});
  await check('Total investido = 3550 + 1600 + 1000',async()=>{await tab('Visão geral');await until(async()=>brl(await p.locator('.investment-summary-top strong').innerText())==='R$ 6.150,00','total '+await p.locator('.investment-summary-top strong').innerText());});
  const move=async(kind,fields)=>{const f=p.locator('section.investment-panel').filter({has:p.getByRole('heading',{name:'Movimentações'})}).locator('form');await f.getByLabel('Tipo').selectOption({label:kind});for(const [l,v] of Object.entries(fields)){const c=l==='Posição'?f.locator('select').nth(1):f.getByLabel(l,{exact:true});if(l==='Posição')await c.selectOption({label:v});else await c.fill(String(v));}await btn(f,'Registrar movimentação').click();};
  await check('Caixa: abertura 1000, compra 10 a 35,50 → caixa 645 e 110 unidades',async()=>{await p.getByLabel('Saldo de abertura (R$)').fill('1000');await btn(p,'Registrar abertura').click();await has(p,'Saldo: R$ 1.000,00');await move('Compra',{'Posição':'Taesa','Quantidade':10,'Preço unitário':35.5});await has(p,'Saldo: R$ 645,00');await tab('Ações');await has(p,'Quantidade: 110');});
  await check('Vender mais do que possui é recusado',async()=>{await tab('Visão geral');await move('Venda',{'Posição':'Taesa','Quantidade':500,'Preço unitário':35.5});await p.waitForTimeout(400);ok((await text(p)).includes('Saldo: R$ 645,00'),'caixa mudou');return 'aviso: '+brl(await p.locator('.investment-message').innerText());});
  await check('Compra acima do caixa é recusada',async()=>{await move('Compra',{'Posição':'Taesa','Quantidade':100,'Preço unitário':35.5});await p.waitForTimeout(400);ok((await text(p)).includes('Saldo: R$ 645,00'),'caixa mudou');return 'aviso: '+brl(await p.locator('.investment-message').innerText());});
  await check('Provento: 110 × 0,50 entra no caixa uma vez (700)',async()=>{await tab('Proventos e alertas');await p.getByLabel('Ativo').selectOption({label:'Taesa'});await p.getByLabel('Valor por unidade (R$)').fill('0.5');await p.getByLabel('Quantidade elegível na data-com').fill('110');await p.getByLabel('Pagamento (vazio = a definir)').fill('2026-10-20');await p.getByLabel(/Conferi a quantidade/).check();await btn(p,'Adicionar evento').click();await btn(p,'Confirmar recebimento no caixa').click();await until(()=>btn(p,'Confirmar recebimento no caixa').isDisabled(),'permite receber duas vezes');await tab('Visão geral');await has(p,'Saldo: R$ 700,00');});
  await check('Texto da aba ativa é legível (contraste >= 4,5), com e sem o mouse em cima',async()=>{const c=async()=>{await p.waitForTimeout(400);return p.locator('.investment-tabs button[aria-pressed=true]').evaluate(e=>{const l=c=>{const v=c.match(/[\d.]+/g).slice(0,3).map(x=>{x/=255;return x<=.03928?x/12.92:((x+.055)/1.055)**2.4;});return .2126*v[0]+.7152*v[1]+.0722*v[2];};const s=getComputedStyle(e),a=l(s.color),b=l(s.backgroundColor);return +((Math.max(a,b)+.05)/(Math.min(a,b)+.05)).toFixed(2);});};await tab('Ações');const over=await c();await p.mouse.move(5,5);const out=await c();ok(over>=4.5&&out>=4.5,`contraste com mouse ${over}, sem mouse ${out}`);return `${over} / ${out}`;});
  await check('Planejador calcula sem gravar',async()=>{await tab('Planejador');await has(p,'Planejador de renda e aportes');ok(!(await text(p)).includes('NaN'),'NaN na tela');});
  await check('Evolução patrimonial mostra Outubro',async()=>{await tab('Evolução patrimonial');await has(p,'Outubro / 2026');});
  await check('Transportar saldo para Novembro',async()=>{await p.locator('.investment-toolbar select').selectOption({label:'Novembro / 2026'});await tab('Visão geral');await btn(p,'Transportar o último saldo anterior para este mês').click();await until(async()=>brl(await p.locator('.investment-summary-top strong').innerText())!=='R$ 0,00','não transportou');return brl(await p.locator('.investment-summary-top strong').innerText());});
  await check('Zerar saldo pede confirmação',async()=>{await tab('Renda fixa');const row=p.locator('.investment-list > *').filter({hasText:'CDB Banco'});await has(p,/Valor real\s*R\$ 1\.000,00/);await btn(row,'Zerar saldo').click();await btn(p,'Confirmar zerar saldo').click();await until(async()=>/Valor real\s*R\$ 0,00/.test(brl(await row.innerText())),'saldo não zerou');});
  await check('Sincroniza cifrado',async()=>{await synced(p,st);ok(sealed(st),'sem cifra');noPlain(st,['Taesa','TAEE11"','CDB Banco'].filter(w=>w!=='TAEE11"'));});
}),
suite('Dois aparelhos',async({st,dev,check})=>{
  const a=await dev();await check('Aparelho A entra e registra',async()=>{await login(a,st);await refMonth(a,'Outubro');await quick(a,'income',{value:1000,desc:'RendaA'});await synced(a,st);},true);
  const b=await dev();
  await check('Aparelho B entra com a mesma senha, sem novo código, e vê os dados',async()=>{await login(b,st,{first:false});await refMonth(b,'Outubro');await has(b,'RendaA',15000);},true);
  const syncBtn=p=>p.locator('.v-sync');const sync=async p=>{await syncBtn(p).click();await p.waitForTimeout(150);await until(async()=>!(await syncBtn(p).innerText()).includes('Sincronizando'),'sincronização não terminou');};
  await check('Edição em B chega em A',async()=>{await quick(b,'expense',{value:200,desc:'GastoB'});await synced(b,st);await sync(a);await has(a,'GastoB');});
  await check('Sem internet: edita, avisa e envia ao reconectar',async()=>{await a.context().setOffline(true);await has(a,'Offline');await quick(a,'expense',{value:50,desc:'SemRede'});await has(a,'Offline · cópia local criptografada');await a.context().setOffline(false);await synced(a,st);await sync(b);await has(b,'SemRede');});
  await check('Edição simultânea vira conflito, sem perder nenhuma versão',async()=>{await b.context().setOffline(true);await quick(b,'expense',{value:11,desc:'ConflitoB'});await quick(a,'expense',{value:22,desc:'ConflitoA'});await synced(a,st);await b.context().setOffline(false);await has(b,'Existem alterações em outro dispositivo para revisar.',15000);await btn(b,'Revisar').click();await btn(b,'Usar versão da nuvem').click();await has(b,'Versão da nuvem carregada');await btn(b,'Histórico').click();await has(b,'Antes de resolver conflito');await b.keyboard.press('Escape');await has(b,'ConflitoA');});
  const key='months/2026-10';
  const findKey=()=>[...st.docs.keys()].find(k=>k.startsWith('months/')&&/10|out/i.test(k))??key;
  let old;
  await check('Servidor devolve versão antiga: app para e oferece manter a do aparelho',async()=>{const k=findKey();old=st.docs.get(k);await quick(a,'expense',{value:33,desc:'Recente'});await until(()=>st.docs.get(k)!==old,'não gravou');await synced(a,st);st.docs.set(k,old);await a.waitForTimeout(100);await syncBtn(a).click();await has(a,'versão mais antiga',10000);await btn(a,'Revisar').click();await btn(a,'Manter a versão deste aparelho (recomendado)').click();await has(a,'Versão deste aparelho mantida');ok(st.docs.get(k)!==old,'nuvem não recebeu a versão nova');await a.keyboard.press('Escape');await has(a,'Recente');});
  await check('Servidor troca um mês por texto claro: recusado',async()=>{const k=findKey(),good=st.docs.get(k);st.docs.set(k,{...good,payload:{data:{invasor:1}},updated_at:new Date().toISOString()});await a.waitForTimeout(300);await syncBtn(a).click();await has(a,/texto claro/);st.docs.set(k,good);await syncBtn(a).click();await until(async()=>!(await text(a)).includes('texto claro'),'não se recuperou');await has(a,'Recente');});
  await check('Nada legível foi enviado',async()=>{ok(sealed(st),'sem cifra');noPlain(st,['RendaA','GastoB','ConflitoA','Recente']);});
}),
suite('Sem cartao',async({st,dev,check})=>{
  const p=await dev();await check('Login',()=>login(p,st),true);
  const block=()=>p.locator('main div.bg-white').filter({has:p.locator('h3',{hasText:'Compras parceladas'})}).last();
  await check('Parcela sem cartão: Real de Outubro NÃO se repete em Novembro',async()=>{
    await refMonth(p,'Outubro');await nav(p,'Meses');await btn(block(),'Adicionar linha').click();
    const row=block().locator('tbody tr').last();await row.locator('input').nth(0).fill('Sofa');await p.waitForTimeout(400);
    for(const [i,v] of [[1,'100'],[3,'3'],[2,'100']]){await row.locator('input').nth(i).fill(v);await p.waitForTimeout(250);}
    await refMonth(p,'Novembro');await until(async()=>(await values(p)).includes('Sofa'),'parcela não projetada');
    const v=await block().locator('tbody tr').first().locator('input').evaluateAll(x=>x.map(i=>i.value));ok(!Number(v[2]),'Novembro já nasce com Real '+v[2]+' ('+v.join(' | ')+')');});
  await check('Cartão cadastrado em Outubro aparece em Novembro, mesmo com parcelas editadas antes em Novembro',async()=>{
    await refMonth(p,'Novembro');await btn(block(),'Adicionar linha').click();await p.waitForTimeout(500);
    await refMonth(p,'Outubro');await nav(p,'Cartões');await p.getByRole('button',{name:/Adicionar cartão|Cadastrar primeiro cartão/}).first().click();
    await dlg(p).getByLabel('Apelido').fill('Verde');await dlg(p).getByLabel(/Últimos quatro/).fill('1234');await dlg(p).getByLabel('Limite (R$)').fill('500');await dlg(p).getByLabel('Dia de fechamento').fill('5');await btn(dlg(p),'Salvar cartão').click();await dlg(p).waitFor({state:'detached'});
    await has(p,'Verde');await refMonth(p,'Novembro');await has(p,'Verde',3000);});
}),
suite('Digitacao',async({st,dev,check})=>{
  const p=await dev();await check('Login',()=>login(p,st),true);
  await refMonth(p,'Outubro');await nav(p,'Meses');
  const cdp=await p.context().newCDPSession(p);const want='Supermercado do bairro';
  const block=p.locator('main div.bg-white').filter({has:p.locator('h3',{hasText:'Compras parceladas'})}).last();
  const rows=block.locator('tbody tr').filter({has:p.locator('input')});
  for(const [cpu,d] of [[1,0],[1,30],[1,100],[4,100],[4,180]])await check(`Digitar descrição com ${d} ms por tecla, processador ${cpu}x mais lento`,async()=>{
    await cdp.send('Emulation.setCPUThrottlingRate',{rate:cpu});
    const n=await rows.count();await btn(block,'Adicionar linha').click();await until(async()=>await rows.count()===n+1,'linha não apareceu');
    const i=rows.last().locator('input').first();await i.click();await i.pressSequentially(want,{delay:d});await p.waitForTimeout(1500);
    const v=await i.inputValue();ok(v===want,'ficou "'+v+'"');});
  await cdp.send('Emulation.setCPUThrottlingRate',{rate:1});
  await check('Previsto 150, Tab, Real 75, sem pausa: os dois valores ficam',async()=>{const r=rows.last();await r.locator('input').nth(1).click();await p.keyboard.type('150');await p.keyboard.press('Tab');await p.keyboard.type('75');await p.waitForTimeout(1200);
    const v=await r.locator('input').evaluateAll(x=>x.map(i=>i.value));ok(+v[1]===150&&+v[2]===75,'ficou '+v.slice(1,3).map(x=>x||'vazio').join(' e '));});
}),
suite('Aviso revisar',async({st,dev,check})=>{
  const p=await dev();await check('Login e lançamento',async()=>{await login(p,st);await refMonth(p,'Outubro');await quick(p,'income',{value:10,desc:'Um'});await synced(p,st);},true);
  await check('Aviso de versão antiga continua visível depois de salvar outra coisa',async()=>{
    const k=[...st.docs.keys()].find(k=>k.startsWith('months/')&&/10|out/i.test(k)),old=st.docs.get(k);
    await quick(p,'expense',{value:3,desc:'Dois'});await until(()=>st.docs.get(k)!==old,'não gravou');await synced(p,st);
    await btn(p,'Dados e sincronização').click();const auto=p.getByRole('checkbox').first();if(await auto.count()&&await auto.isChecked())await auto.uncheck();await p.keyboard.press('Escape');
    st.docs.set(k,old);await p.locator('.v-sync').click();await has(p,'versão mais antiga',10000);
    await quick(p,'expense',{value:4,desc:'Tres'});await p.waitForTimeout(800);ok((await text(p)).includes('versão mais antiga')||await btn(p,'Revisar').count(),'o aviso sumiu com a pendência ainda aberta');});
  for(const w of [390,360])await check(`${w}px · aviso sem palavra partida`,async()=>{await p.setViewportSize({width:w,height:800});await p.waitForTimeout(300);await p.screenshot({path:path.join(SHOTS,`texto-aviso-${w}.png`)});const c=await splitWords(p);ok(!c.length,'partido: '+c.join(' | '));});
}),
suite('Tema',async({st,dev,check})=>{
  // Tema claro/escuro: botão no topo, escolha guardada no aparelho, contraste dos textos no escuro.
  const p=await dev();await check('Login',()=>login(p,st),true);
  const dark=()=>p.evaluate(()=>document.documentElement.dataset.theme==='dark');
  const bg=()=>p.evaluate(()=>getComputedStyle(document.querySelector('.v-app')).backgroundColor);
  const pedido=process.env.TEMA==='escuro';
  await check('Abre no tema '+(pedido?'escuro escolhido antes':'claro (padrão)'),async()=>{ok(await dark()===pedido,'tema inicial errado');return await bg();});
  if(pedido){await p.getByRole('button',{name:'Usar tema claro'}).click();ok(!await dark(),'não voltou ao claro');}
  await check('Botão do topo liga o tema escuro',async()=>{await p.getByRole('button',{name:'Usar tema escuro'}).click();ok(await dark(),'sem data-theme=dark');const c=await bg();ok(c==='rgb(10, 22, 40)','fundo '+c);ok(await p.getByRole('button',{name:'Usar tema claro'}).isVisible(),'botão não mudou');});
  await check('A escolha continua depois de recarregar',async()=>{await p.reload();await login(p,st).catch(()=>{});await p.getByRole('button',{name:'Usar tema claro'}).waitFor({timeout:15000});ok(await dark(),'perdeu o tema');});
  // Contraste: cada texto visível contra o fundo efetivo (primeiro ancestral com fundo sólido). WCAG: 4,5 (3 para texto grande).
  const contrast=()=>p.evaluate(()=>{
    const rgb=c=>{const m=c.match(/[\d.]+/g)?.map(Number)||[0,0,0,0];return {r:m[0],g:m[1],b:m[2],a:m[3]??1};};
    const lum=({r,g,b})=>{const f=v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4;};return .2126*f(r)+.7152*f(g)+.0722*f(b);};
    const mix=(t,b)=>({r:t.r*t.a+b.r*(1-t.a),g:t.g*t.a+b.g*(1-t.a),b:t.b*t.a+b.b*(1-t.a),a:1});
    const back=e=>{const layers=[];for(let n=e;n;n=n.parentElement){const s=getComputedStyle(n);if(s.backgroundImage!=='none'&&!n.matches('.v-donut'))return null;const c=rgb(s.backgroundColor);if(c.a>0){layers.push(c);if(c.a>=1)break;}}
      let out={r:255,g:255,b:255,a:1};for(const c of layers.reverse())out=mix(c,out);return out;};
    const bad=[],w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
    for(let t;t=w.nextNode();){const e=t.parentElement;if(!t.textContent.trim()||!e||['SCRIPT','STYLE','OPTION','TITLE'].includes(e.tagName)||e.closest('svg,.v-sr-only,[aria-hidden=true]'))continue;
      const r=e.getBoundingClientRect();if(!r.width||!r.height)continue;const s=getComputedStyle(e);if(s.visibility==='hidden'||+s.opacity===0||e.closest('button:disabled,.read,.v-nav-measured>[aria-current=page]'))continue;
      const b=back(e);if(!b)continue;const f=mix(rgb(s.color),b);const L1=lum(f),L2=lum(b),cr=(Math.max(L1,L2)+.05)/(Math.min(L1,L2)+.05);
      const big=parseFloat(s.fontSize)>=24||(parseFloat(s.fontSize)>=18.6&&+s.fontWeight>=700);if(cr<(big?3:4.5))bad.push(cr.toFixed(2)+' "'+t.textContent.trim().slice(0,30)+'"');}
    return [...new Set(bad)];});
  for(const s of ['Visão geral','Meses','Patrimônio','Cartões','Auditoria'])await check('Escuro · '+s+': contraste dos textos',async()=>{await nav(p,s);await p.waitForTimeout(500);
    await p.screenshot({path:path.join(SHOTS,'escuro-'+s.normalize('NFD').replace(/[^A-Za-z]/g,'')+'.png'),fullPage:true});const b=await contrast();ok(!b.length,b.slice(0,6).join(' | '));});
  await check('Escuro · janela de lançamento: contraste',async()=>{await nav(p,'Visão geral');await p.getByRole('button',{name:'Registrar despesa'}).first().click();await p.getByRole('dialog').waitFor();await p.waitForTimeout(400);
    await p.screenshot({path:path.join(SHOTS,'escuro-janela.png')});const b=await contrast();await p.keyboard.press('Escape');ok(!b.length,b.slice(0,6).join(' | '));});
  await check('Escuro · celular 360 px: contraste e sem rolagem lateral',async()=>{await p.setViewportSize({width:360,height:800});await p.waitForTimeout(300);await p.screenshot({path:path.join(SHOTS,'escuro-360.png'),fullPage:true});
    const w=await p.evaluate(()=>document.documentElement.scrollWidth);ok(w<=360,'largura '+w);const b=await contrast();ok(!b.length,b.slice(0,6).join(' | '));await p.setViewportSize({width:1360,height:900});});
  await check('Botão volta ao tema claro, e o claro continua igual',async()=>{await p.getByRole('button',{name:'Usar tema claro'}).click();ok(!await dark(),'ainda escuro');await p.mouse.move(5,5);await p.waitForTimeout(700);const c=await bg();ok(c==='rgb(246, 244, 239)','fundo '+c);
    await p.screenshot({path:path.join(SHOTS,'claro-Visaogeral.png'),fullPage:true});const b=await contrast();return b.length?'claro já tinha: '+b.slice(0,3).join(' | '):'';});
}),
suite('Planejador',async({st,dev,check})=>{
  const p=await dev();await check('Login',()=>login(p,st),true);
  const form=p.locator('.planner-form'),out=p.locator('.planner-result');
  const open=async()=>{await nav(p,'Patrimônio');await p.locator('.investment-toolbar select').selectOption({label:'Dezembro / 2026'});await btn(p.locator('.investment-tabs'),'Planejador').click();};
  const fill=async(g,c,y,m,d='true')=>{const n=form.locator('input');await n.nth(0).fill(String(g));await n.nth(1).fill(String(c));await n.nth(2).fill(String(y));await form.locator('select').nth(0).selectOption(String(m));await form.locator('select').nth(1).selectOption(d);await btn(form,'Simular').click();};
  await check('Sem histórico: mostra a projeção e explica por que não há % de ajuste',async()=>{await open();ok(!(await text(p)).includes('Caixa para alocação simulada'),'campo de caixa ainda existe');ok(!await out.count(),'resultado antes de simular');await fill(2000,1500,10,60);await has(p,'Não dá para calcular o ajuste');await has(p,'R$ 240.000,00');});
  await check('Exemplo do pedido: renda 5.000 e gastos 4.000 nos 3 meses → reduzir 52,5% ou renda +42%',async()=>{
    await nav(p,'Visão geral');await refMonth(p,'Dezembro');
    for(const m of ['09','10','11']){await quick(p,'income',{value:5000,desc:'R'+m,date:'2026-'+m+'-10'});await quick(p,'expense',{value:4000,desc:'G'+m,date:'2026-'+m+'-11'});}
    await open();await fill(2000,1500,10,60);
    for(const t of ['Reduza seus gastos em 52,5%','De R$ 4.000,00 para R$ 1.900,71','aumente a renda em 42%','R$ 3.099,29','8 anos e 7 meses','R$ 116.155,61','esse aporte é maior que a sua sobra média de R$ 1.000,00','Setembro/2026, Outubro/2026, Novembro/2026'])await has(p,t,3000);
    await p.screenshot({path:path.join(SHOTS,'planejador.png'),fullPage:true});});
  await check('Mudar um campo apaga o resultado antigo',async()=>{await form.locator('input').nth(0).fill('100');ok(!await out.count(),'resultado antigo na tela');});
  await check('Meta que cabe na sobra: nenhum ajuste; campo vazio e yield 0 são recusados',async()=>{await fill(100,1500,10,60);await has(p,'Nenhum ajuste necessário');await fill(2000,'',10,60);await has(p,'Informe um aporte mensal');await fill(2000,1500,0,60);await has(p,'Informe um yield anual');});
  await check('Meta alta: avisa que só cortar gastos não basta',async()=>{await fill(9000,1500,10,60,'false');await has(p,'Só cortar gastos não basta');await has(p,/Aumente sua renda em/);});
  await check('Resultado cabe em 360 px',async()=>{await p.setViewportSize({width:360,height:800});await p.waitForTimeout(250);const w=await p.evaluate(()=>[document.documentElement.scrollWidth,document.documentElement.clientWidth]);ok(w[0]<=w[1]+1,w.join('/'));const cut=await p.evaluate(()=>[...document.querySelectorAll('.v-main-nav button,.planner-result strong')].filter(e=>{const n=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(let t;t=n.nextNode();){for(const m of t.data.matchAll(/\S+/g)){const r=document.createRange();r.setStart(t,m.index);r.setEnd(t,m.index+m[0].length);const tops=new Set([...r.getClientRects()].map(x=>Math.round(x.top)));if(tops.size>1&&!m[0].includes('/'))return true;}}return false;}).map(e=>e.textContent));ok(!cut.length,'palavra partida: '+cut.join(' | '));await p.screenshot({path:path.join(SHOTS,'planejador-360.png'),fullPage:true});});
  await check('Simular não grava nada',async()=>{ok(!(await p.locator('.investment-message').count()),'mensagem de gravação');});
}),
suite('Editar sincronizando',async({st,dev,check})=>{
  const saldo=p=>p.locator('main input').evaluateAll(x=>x.map(i=>i.value));
  // A 1ª leitura só valida; na 2ª o mês vai para o cofre. Segura o que vem depois: a tela só relê no fim da sincronização.
  const hold=()=>{let free;const wait=new Promise(r=>free=r);let seen=false,lists=0;st.hook=async(rows,u)=>{if(u.searchParams.get('month_key'))return rows;if(u.searchParams.get('kind')==='eq.months')lists++;else if(lists>=2){seen=true;await wait;}return rows;};return {seen:()=>seen,free:()=>{st.hook=null;free();}};};
  const both=async(p,label)=>{await has(p,'Existem alterações em outro dispositivo para revisar.',15000);await btn(p,'Revisar').first().click();await btn(p,'Usar versão da nuvem').click();await has(p,'Versão da nuvem carregada');await p.keyboard.press('Escape');};
  const a=await dev();await check('Aparelho A registra e sincroniza',async()=>{await login(a,st);await refMonth(a,'Outubro');await quick(a,'income',{value:1000,desc:'BaseA'});await synced(a,st);},true);
  const b=await dev();
  await check('Aparelho novo: digitar durante a primeira sincronização não apaga a nuvem',async()=>{
    const h=hold();await login(b,st,{first:false});await until(()=>h.seen(),'não sincronizou');await refMonth(b,'Outubro');await nav(b,'Meses');
    ok(!(await saldo(b)).includes('BaseA'),'a tela já mostrava a nuvem: o teste perdeu a janela');
    const r=b.locator('main tbody tr').first();await r.locator('input[type=number]').nth(1).fill('55');await b.waitForTimeout(500);h.free();await both(b);
    await until(async()=>(await saldo(b)).includes('BaseA'),'mudança de A sumiu');});
  await check('Aparelho em uso: digitar enquanto chega a mudança do outro vira conflito',async()=>{
    await quick(a,'expense',{value:70,desc:'NovoDeA'});await synced(a,st);
    const h=hold();await nav(b,'Visão geral');await b.locator('.v-sync').click();await nav(b,'Meses');await until(()=>h.seen(),'não sincronizou');await b.waitForTimeout(300);
    ok(!(await saldo(b)).includes('NovoDeA'),'a tela já mostrava a nuvem: o teste perdeu a janela');
    await b.locator('main tbody tr').first().locator('input[type=number]').nth(1).fill('66');await b.waitForTimeout(500);h.free();await both(b);
    await until(async()=>(await saldo(b)).includes('NovoDeA'),'mudança de A sumiu');});
}),
suite('Backup',async({st,dev,check})=>{
  const p=await dev();await check('Login e lançamento',async()=>{await login(p,st);await refMonth(p,'Outubro');await quick(p,'income',{value:777,desc:'BackupMarca'});await synced(p,st);},true);
  const file=path.join(HERE,'backup.json');
  await btn(p,'Dados e sincronização').click();
  await check('Exportar backup protegido (arquivo sem dado legível)',async()=>{await btn(p,'Exportar backup protegido').click();await p.getByLabel('Senha do backup',{exact:true}).fill('senha-longa-123');await p.getByLabel('Repita a senha do backup').fill('senha-longa-123');const d=p.waitForEvent('download');await btn(p,'Criptografar e baixar').click();await (await d).saveAs(file);ok(!fs.readFileSync(file,'utf8').includes('BackupMarca'),'backup legível');},true);
  await check('Senha errada do backup é recusada',async()=>{await p.locator('input[type=file]').setInputFiles(file);await p.getByLabel('Senha do backup',{exact:true}).fill('senha-errada-1');await btn(p,'Desbloquear arquivo').click();await p.waitForTimeout(1500);ok(!(await text(p)).includes('Restaurar cópia local'),'abriu com senha errada');return brl(await p.locator('.backup-transfer [role=status]').innerText());});
  await check('Restaurar traz o lançamento apagado de volta',async()=>{await p.keyboard.press('Escape');await nav(p,'Meses');await p.locator('main tr').filter({has:p.locator('input[value="BackupMarca"]')}).getByTitle('Remover linha').click();await until(async()=>!(await values(p)).includes('BackupMarca'),'não removeu');await btn(p,'Dados e sincronização').click();await p.locator('input[type=file]').setInputFiles(file);await p.getByLabel('Senha do backup',{exact:true}).fill('senha-longa-123');await btn(p,'Desbloquear arquivo').click();await btn(p,'Restaurar cópia local').click();await has(p,'Backup importado');await p.keyboard.press('Escape');await until(async()=>(await values(p)).includes('BackupMarca'),'não voltou');});
  await check('Arquivo que não é backup é recusado',async()=>{await btn(p,'Dados e sincronização').click();await p.locator('input[type=file]').setInputFiles({name:'x.json',mimeType:'application/json',buffer:Buffer.from('{"a":1}')});await has(p,'Backup inválido');});
}),
suite('Celular',async({st,dev,check})=>{
  const p=await dev({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  await check('Login no celular',()=>login(p,st),true);
  await refMonth(p,'Outubro');await quick(p,'income',{value:1234567.89,desc:'Uma descrição bem comprida para testar a quebra'});
  if(await btn(p,'Fechar aviso').count())await btn(p,'Fechar aviso').click();
  for(const w of [360,390,768])for(const s of ['Visão geral','Meses','Patrimônio','Cartões','Auditoria'])await check(`${w}px · ${s} sem rolagem lateral`,async()=>{await p.setViewportSize({width:w,height:844});await nav(p,s);await p.waitForTimeout(250);const r=await p.evaluate(()=>({sw:document.documentElement.scrollWidth,iw:document.documentElement.clientWidth,bad:[...document.querySelectorAll('body *')].filter(e=>{const b=e.getBoundingClientRect();if(b.width<2||b.right<=document.documentElement.clientWidth+1)return false;for(let q=e.parentElement;q;q=q.parentElement)if(['auto','scroll','hidden','clip'].includes(getComputedStyle(q).overflowX)&&q!==document.body&&q!==document.documentElement)return false;return true;}).slice(0,3).map(e=>e.tagName+'.'+e.className)}));if(w===390)await p.screenshot({path:path.join(SHOTS,'tela-'+s.normalize('NFD').replace(/[^\w]/g,'')+'.png'),fullPage:false});ok(r.sw<=r.iw+1&&!r.bad.length,`largura ${r.sw}/${r.iw} ${r.bad.join(', ')}`);});
}),
suite('Textos no celular',async({st,dev,check})=>{
  const p=await dev({viewport:{width:360,height:800},isMobile:true,hasTouch:true});
  let code;await check('Login em 360 px',()=>login(p,st,{onCode:async()=>{code=await splitWords(p);await p.locator('.recovery-code').screenshot({path:path.join(SHOTS,'texto-codigo-360.png')});}}),true);
  await check('Código de recuperação quebra só no hífen',async()=>ok(!code.length,code.join(' | ')));
  await refMonth(p,'Outubro');await quick(p,'income',{value:3500.5,desc:'Salário'});await quick(p,'expense',{value:1234.56,desc:'Aluguel'});await synced(p,st);
  await btn(p,'Fechar aviso').click({timeout:1500}).catch(()=>{});
  const look=async(env,s)=>{for(const w of [390,360])await check(`${w}px · ${env} · ${s}: nada partido nem fora da tela`,async()=>{await p.setViewportSize({width:w,height:800});await p.waitForTimeout(300);await p.screenshot({path:path.join(SHOTS,`texto-${env}-${s}-${w}.png`.normalize('NFD').replace(/[^\w.-]/g,'')),fullPage:true});const c=await splitWords(p);ok(!c.length,'partido: '+c.join(' | '));const r=await p.evaluate(()=>[document.documentElement.scrollWidth,document.documentElement.clientWidth]);ok(r[0]<=r[1]+1,'rolagem lateral '+r.join('/'));});};
  for(const s of ['Visão geral','Meses','Patrimônio','Cartões','Auditoria']){await nav(p,s);await look('Pessoal',s);if(s==='Meses')await check('Ícone de enviar no centro do botão',async()=>{const d=await p.evaluate(()=>[...document.querySelectorAll('#advisor-chat form button,#advisor-chat button[title="Limpar historico"]')].map(b=>{const a=b.getBoundingClientRect(),i=b.querySelector('svg').getBoundingClientRect();return Math.abs(a.left+a.width/2-i.left-i.width/2);}));ok(d.length===2&&d.every(x=>x<1.5),'desvio: '+d.join(', '));});}
  await btn(p,'Empresarial').click();
  for(const s of ['Visão geral','Meses']){await nav(p,s);await look('Empresarial',s);}
  await check('Contas bancárias sem rótulo inventado',async()=>{const n=await p.evaluate(()=>[...document.querySelectorAll('table.mobile-table')].filter(t=>!t.querySelector('thead')&&t.querySelector('td[data-label]')).length);ok(n===0,n+' tabela(s) sem cabeçalho com rótulo');});
}),
];
const t0=Date.now();
const chosen=suites.filter(s=>!only.length||only.includes(s.name));
const guard=setTimeout(()=>{console.log('TEMPO ESGOTADO');report();process.exit(2);},150000);
function report(){for(const r of results.sort((a,b)=>suites.findIndex(s=>s.name===a.suite)-suites.findIndex(s=>s.name===b.suite)))console.log(`${r.status.padEnd(6)} [${r.suite}] ${r.label}${r.note?' — '+r.note:''}${r.erro?'\n         '+r.erro+(r.shot?' ('+r.shot+')':''):''}`);const c=s=>results.filter(r=>r.status===s).length;console.log(`\n${c('OK')} OK, ${c('FALHOU')} falharam, ${c('NAO EXECUTADO')} não executados em ${((Date.now()-t0)/1000).toFixed(1)} s`);fs.writeFileSync(path.join(HERE,'resultado.json'),JSON.stringify(results,null,1));}
// No máximo 6 roteiros por vez: 12 entradas simultâneas estouram o tempo de criação da chave.
const queue=[...chosen];await Promise.all(Array.from({length:6},async()=>{for(let s;s=queue.shift();)await run(s);}));
clearTimeout(guard);report();await browser.close();server.close();process.exitCode=results.some(r=>r.status==='FALHOU'||r.status==='NAO EXECUTADO')?1:0;
