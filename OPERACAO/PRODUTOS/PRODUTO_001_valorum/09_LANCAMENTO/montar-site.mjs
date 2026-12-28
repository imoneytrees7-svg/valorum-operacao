// Monta o site completo para a Vercel: página de vendas em "/" e app em "/login".
// Uso: node montar-site.mjs <pasta do app (worktree candidata)> <pasta de saída> [pasta da página de vendas]
// Pasta da página de vendas: padrão 06_MARKETING/landing; a v4 (T-0049) é 06_MARKETING/landing-v4.
// Scripts locais da página (ex.: lenis.min.js) são copiados para a raiz do site e passam a ser pedidos em "/arquivo".
// A página de vendas aprovada (06_MARKETING/landing/index.html) não é alterada; a cópia publicada recebe:
//  - botões "Entrar"/"Solicitar convite" apontando para /login;
//  - o script embutido movido para /landing.js (a regra de segurança não permite script embutido);
//  - /entrada.js, que repassa ao app os links de convite e de confirmação de e-mail que chegam na raiz.
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import fs from 'node:fs';
import path from 'node:path';
const [appArg,outArg,landingArg]=process.argv.slice(2);
if(!outArg){console.log('Uso: node montar-site.mjs <app> <saída>');process.exit(1);}
const HERE=path.dirname(fileURLToPath(import.meta.url));
const APP=path.resolve(appArg),OUT=path.resolve(outArg),STATIC=path.join(OUT,'.vercel','output','static');
const LANDING_DIR=landingArg?path.resolve(landingArg):path.resolve(HERE,'../06_MARKETING/landing');
const LANDING=path.join(LANDING_DIR,'index.html');
const PRIVACIDADE=path.resolve(HERE,'../06_MARKETING/landing/privacidade.html');
const fail=m=>{console.error('ERRO: '+m);process.exit(1);};
if(fs.existsSync(OUT))fail('a pasta de saída já existe: '+OUT);

// 1) Build do app para /login (o service worker e o manifesto já saem ajustados).
const b=spawnSync('npm run build',{cwd:APP,shell:true,stdio:'inherit',env:{...process.env,VALORUM_APP_PATH:'/login'}});
if(b.status!==0)fail('o build do app falhou.');
fs.mkdirSync(STATIC,{recursive:true});
fs.cpSync(path.join(APP,'dist'),STATIC,{recursive:true});
fs.renameSync(path.join(STATIC,'index.html'),path.join(STATIC,'login.html'));

// 2) Página de vendas.
let html=fs.readFileSync(LANDING,'utf8');
const inline=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
if(inline.length!==1)fail(`esperava 1 script embutido na página de vendas, achei ${inline.length}.`);
fs.writeFileSync(path.join(STATIC,'landing.js'),inline[0][1].trim()+'\n');
html=html.replace(inline[0][0],'<script src="/landing.js"></script>');
const links=html.split('href="https://www.valorumdash.com.br"').length-1;
if(!links)fail('nenhum link para o app encontrado na página de vendas.');
html=html.split('href="https://www.valorumdash.com.br"').join('href="/login"');
// Scripts locais da página: copiados para a raiz do site.
for(const m of [...html.matchAll(/<script src="([^"/:]+\.js)"><\/script>/g)]){
  const f=path.join(LANDING_DIR,m[1]);
  if(!fs.existsSync(f))fail('script local não encontrado: '+f);
  fs.copyFileSync(f,path.join(STATIC,m[1]));
  html=html.replace(m[0],'<script src="/'+m[1]+'"></script>');
}
if(!html.includes('<meta charset="utf-8">'))fail('página de vendas sem <meta charset="utf-8">.');
html=html.replace('<meta charset="utf-8">','<meta charset="utf-8">\n<script src="/entrada.js"></script>');
fs.writeFileSync(path.join(STATIC,'index.html'),html);
// Página de Planos em /planos (T-0057), quando existir na pasta da página de vendas: mesmo CSP da página de vendas.
const PLANOS=path.join(LANDING_DIR,'planos.html');
const temPlanos=fs.existsSync(PLANOS);
if(temPlanos){
  const ph=fs.readFileSync(PLANOS,'utf8');
  if(/<script>/.test(ph))fail('a página de planos não pode ter script embutido.');
  for(const m of [...ph.matchAll(/<script src="([^"/:]+\.js)"><\/script>/g)]){
    const f=path.join(LANDING_DIR,m[1]);
    if(!fs.existsSync(f))fail('script local não encontrado: '+f);
    fs.copyFileSync(f,path.join(STATIC,m[1]));
  }
  fs.writeFileSync(path.join(STATIC,'planos.html'),ph.replace(/<script src="([^"/:]+\.js)"><\/script>/g,'<script src="/$1"></script>'));
}
// Política de privacidade em /privacidade (sem script e sem arquivo externo: vale a regra estrita do app).
const priv=fs.readFileSync(PRIVACIDADE,'utf8');
if(/<script/i.test(priv)||/https?:\/\/[^"']*\.(css|js)/i.test(priv))fail('a política de privacidade não pode ter script nem arquivo externo.');
fs.writeFileSync(path.join(STATIC,'privacidade.html'),priv);
fs.writeFileSync(path.join(STATIC,'entrada.js'),`// Links de convite e de confirmação de e-mail chegam na raiz do site: repassa ao app, com o mesmo endereço.
(function(){var h=location.hash,s=location.search;
if(/(^|[#&])(invite|access_token|refresh_token|error|error_code|error_description|token_hash|type)=/.test(h)||/[?&](code|token_hash|type|error|error_code)=/.test(s))location.replace('/login'+s+h);})();
`);

// 3) Regras da Vercel: os mesmos cabeçalhos do site no ar; a página de vendas pode carregar a animação (cdnjs)
//    e as fontes (Google Fonts), como ela mesma informa ao visitante. O app continua com a regra estrita.
const common={'Permissions-Policy':'camera=(), microphone=(), geolocation=()','Referrer-Policy':'strict-origin-when-cross-origin','Strict-Transport-Security':'max-age=63072000','X-Content-Type-Options':'nosniff','X-Frame-Options':'DENY'};
const cspApp="default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self' https://eqhmitxvysklellagjuv.supabase.co; worker-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'";
const cspLanding="default-src 'self'; script-src 'self' https://cdnjs.cloudflare.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; img-src 'self' data:; font-src 'self' https://fonts.gstatic.com; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'";
const config={version:3,routes:[
  {src:'/(.*)',continue:true,headers:common},
  {src:'^/(?!((index|planos)\\.html|planos(/(pessoal|empresarial))?/?)?$).*',continue:true,headers:{'Content-Security-Policy':cspApp}},
  {src:'^/((index|planos)\\.html|planos(/(pessoal|empresarial))?/?)?$',continue:true,headers:{'Content-Security-Policy':cspLanding}},
  {src:'^/sw\\.js$',continue:true,headers:{'Cache-Control':'no-cache'}},
  {handle:'filesystem'},
  {src:'^/login/?$',dest:'/login.html'},
  {src:'^/privacidade/?$',dest:'/privacidade.html'},
  ...(temPlanos?[{src:'^/planos(/(pessoal|empresarial))?/?$',dest:'/planos.html'}]:[]),
]};
fs.writeFileSync(path.join(OUT,'.vercel','output','config.json'),JSON.stringify(config,null,1));
console.log(`\nSite montado em ${OUT}\n- página de vendas: / (${links} links para /login)\n- app: /login\n${temPlanos?'- planos: /planos, /planos/pessoal e /planos/empresarial\n':''}- service worker e manifesto do app em /login`);
