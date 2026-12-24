// Teste do site montado (página de vendas em "/", app em "/login"), com um servidor local que aplica
// as regras de .vercel/output/config.json (cabeçalhos, arquivos, /login). Supabase: bloqueado.
// A página de vendas pode buscar a animação no cdnjs e as fontes no Google Fonts (só leitura).
// Uso: node teste-site.mjs <pasta do app> <pasta do site montado>
import {createRequire} from 'node:module';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
const [appArg,siteArg]=process.argv.slice(2);
const {chromium}=createRequire(path.resolve(appArg)+path.sep+'package.json')('@playwright/test');
const OUT=path.resolve(siteArg),STATIC=path.join(OUT,'.vercel','output','static');
const config=JSON.parse(fs.readFileSync(path.join(OUT,'.vercel','output','config.json'),'utf8'));
const TYPES={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.json':'application/json','.webmanifest':'application/manifest+json','.ttf':'font/ttf','.woff2':'font/woff2','.txt':'text/plain'};
const fileFor=p=>{const f=path.join(STATIC,p==='/'?'index.html':decodeURIComponent(p));return f.startsWith(STATIC)&&fs.existsSync(f)&&fs.statSync(f).isFile()?f:null;};
const server=http.createServer((q,s)=>{
  let p=new URL(q.url,'http://x').pathname;const headers={};let file=null,done=false;
  for(const r of config.routes){
    if(r.handle==='filesystem'){file=fileFor(p);if(file)break;done=true;continue;}
    if(!new RegExp(r.src).test(p))continue;
    if(r.headers)Object.assign(headers,r.headers);
    if(r.dest){p=r.dest;if(done){file=fileFor(p);break;}}
    if(!r.continue&&!done)break;
  }
  if(!file){s.writeHead(404,headers);return s.end('404');}
  s.writeHead(200,{...headers,'content-type':TYPES[path.extname(file)]??'application/octet-stream'});fs.createReadStream(file).pipe(s);
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const BASE=`http://127.0.0.1:${server.address().port}`;
const results=[];const ok=(v,m)=>{if(!v)throw Error(m);};
async function check(label,f){try{const n=await f();results.push(['OK',label,n]);console.log('OK      '+label+(n?' — '+n:''));}catch(e){results.push(['FALHOU',label]);console.log('FALHOU  '+label+' — '+e.message.split('\n')[0]);}}
const browser=await chromium.launch({channel:'msedge',headless:true});
const external=[],csp=[];
async function page(opts={}){
  const ctx=await browser.newContext({serviceWorkers:opts.sw?'allow':'block',viewport:{width:1360,height:900},locale:'pt-BR'});
  await ctx.route('**/*',r=>{const u=r.request().url();if(u.startsWith(BASE)||/^https:\/\/(cdnjs\.cloudflare\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)\//.test(u)||u.startsWith('data:')||u.startsWith('blob:'))return r.continue();external.push(u.split('?')[0]);return r.abort();});
  const p=await ctx.newPage();p.setDefaultTimeout(15000);
  p.on('console',m=>{if(m.type()==='error'&&/Content Security Policy|Refused to/i.test(m.text()))csp.push(m.text().slice(0,160));});
  p.on('pageerror',e=>csp.push('erro: '+e.message.slice(0,160)));
  return p;
}
const loginShown=p=>p.getByLabel('E-mail').waitFor({timeout:15000});

const p=await page();
await check('Página de vendas abre na raiz, com animação e fontes',async()=>{const r=await p.goto(BASE+'/');ok(r.status()===200,'status '+r.status());await p.waitForFunction(()=>window.gsap&&window.ScrollTrigger,null,{timeout:15000});const t=await p.title();ok(/Valorum/.test(t),'título '+t);await p.waitForTimeout(800);await p.screenshot({path:path.join(OUT,'..','teste-site-landing.png')});return t;});
await check('Rolagem suave (Lenis) carregada do próprio site, quando a página usa',async()=>{const usa=fs.readFileSync(path.join(STATIC,'index.html'),'utf8').includes('/lenis.min.js');if(!usa)return 'a página não usa';const r=await fetch(BASE+'/lenis.min.js');ok(r.status===200,'status '+r.status);await p.waitForFunction(()=>window.Lenis&&window.__lenis,null,{timeout:10000});return 'ativa';});
await check('Todos os botões de entrar levam a /login',async()=>{const h=await p.$$eval('a',as=>as.map(a=>a.getAttribute('href')).filter(h=>/^(https?:\/\/[^/]*valorumdash|\/login)/.test(h||'')));ok(h.length>=7&&h.every(x=>x==='/login'),h.join(','));return h.length+' links';});
await check('Clicar em Entrar abre o app em /login',async()=>{await p.locator('a.enter').click();await p.waitForURL(BASE+'/login');await loginShown(p);});
await check('Cabeçalhos: regra estrita no app e regra própria na página de vendas',async()=>{const a=await fetch(BASE+'/login'),l=await fetch(BASE+'/');const ca=a.headers.get('content-security-policy')||'',cl=l.headers.get('content-security-policy')||'';ok(/script-src 'self';/.test(ca)&&!ca.includes('cdnjs'),'app: '+ca.slice(0,80));ok(cl.includes('cdnjs.cloudflare.com')&&!cl.includes('supabase'),'vendas: '+cl.slice(0,80));ok(a.headers.get('x-frame-options')==='DENY'&&l.headers.get('x-frame-options')==='DENY','x-frame-options');});
await check('Política de privacidade abre em /privacidade, pelo link do rodapé',async()=>{await p.goto(BASE+'/');await p.locator('#politica a[href="/privacidade"]').click();await p.waitForURL(BASE+'/privacidade');const h=await p.locator('h1').innerText();ok(/Política de Privacidade/.test(h),'título '+h);const t=await p.locator('body').innerText();ok(t.includes('68.288.824/0001-42')&&!t.includes('[PREENCHER'),'dados do fornecedor');const r=await fetch(BASE+'/privacidade');ok(/script-src 'self';/.test(r.headers.get('content-security-policy')||''),'regra de segurança');await p.screenshot({path:path.join(OUT,'..','teste-site-privacidade.png'),fullPage:false});});
await check('Endereço inexistente dá 404',async()=>{const r=await fetch(BASE+'/convite');ok(r.status===404,'status '+r.status);});
const q=await page();
await check('Link de convite que chega na raiz vai para o app',async()=>{const tok='a'.repeat(40);await q.goto(BASE+'/#invite='+tok);await q.waitForURL(u=>u.pathname==='/login',{timeout:10000});await q.waitForTimeout(600);const t=await q.locator('body').innerText();ok(/convite/i.test(t),'tela sem convite');ok(!q.url().includes(tok),'o token ficou no endereço');});
await check('Confirmação de e-mail que chega na raiz vai para o app',async()=>{await q.goto(BASE+'/?code=abc123');await q.waitForURL(u=>u.pathname==='/login'&&u.search==='?code=abc123',{timeout:10000});});
await check('Visita comum na raiz fica na página de vendas',async()=>{await q.goto(BASE+'/#funcionalidades');await q.waitForTimeout(500);ok(new URL(q.url()).pathname==='/','foi para '+q.url());});
const w=await page({sw:true});
await check('Sem internet, /login abre do cache e a página de vendas não é guardada',async()=>{await w.goto(BASE+'/login');await w.evaluate(()=>navigator.serviceWorker.ready);await w.reload();await w.waitForTimeout(800);const keys=await w.evaluate(async()=>{const c=await caches.open((await caches.keys())[0]);return (await c.keys()).map(r=>new URL(r.url).pathname);});ok(keys.includes('/login')&&!keys.includes('/'),'cache: '+keys.slice(0,4).join(','));await w.context().setOffline(true);await w.reload();await loginShown(w);return keys.length+' arquivos no cache';});
await check('Nenhum bloqueio da regra de segurança e nenhum erro na página',async()=>ok(!csp.length,[...new Set(csp)].slice(0,3).join(' | ')));
await check('Nenhum acesso externo além de cdnjs e Google Fonts',async()=>ok(!external.length,[...new Set(external)].join(', ')));
await browser.close();server.close();
const c=s=>results.filter(r=>r[0]===s).length;console.log(`\n${c('OK')} OK, ${c('FALHOU')} falharam`);process.exit(c('FALHOU')?1:0);
