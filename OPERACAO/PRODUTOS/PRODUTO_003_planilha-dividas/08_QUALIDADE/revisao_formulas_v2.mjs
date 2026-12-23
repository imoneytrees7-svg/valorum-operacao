// Interpreta as fórmulas LITERAIS extraídas do PRODUCT_BRIEF.md com semântica do Excel
import fs from 'node:fs';
const md=fs.readFileSync(process.argv[2],'utf8').split(/\r?\n/);
const sec=(a,b)=>{const i=md.findIndex(l=>l.startsWith(a)),j=md.findIndex((l,k)=>k>i&&l.startsWith(b));return md.slice(i,j)};
const F={};const M='Meu mês',D='Minhas dívidas',C='Comparar propostas',P='Acompanhamento';
const set=(s,c,f)=>F[s+'!'+c]=f;
const shift=(f,dc,dr)=>f.replace(/"[^"]*"|(\$?)([A-Z])(\$?)(\d+)(?![\d(])/g,(m,a,c,b,r)=>c?a+(a?c:String.fromCharCode(c.charCodeAt()+dc))+b+(b?r:+r+dr):m);
const f1=l=>(l.match(/`(=[^`]+)`/)||[])[1];
for(const l of sec('## 5.','## 6.')){const m=l.match(/^\| (?:B)?(\d+) \|/);if(m&&f1(l))set(M,'B'+m[1],f1(l))}
const rows=(c,f)=>{for(let i=0;i<20;i++)set(D,c+(4+i),shift(f,0,i))};
for(const l of sec('### 6.2','### 6.3')){const m=l.match(/^\| ([K-T]) \|/);if(m&&f1(l))rows(m[1],f1(l))}
rows('N',md.find(l=>l.startsWith('N4: ')).slice(4));
for(const l of sec('### 6.5','## 7.')){const m=l.match(/^- (B\d+),/);if(m&&f1(l))set(D,m[1],f1(l))}
for(const l of sec('## 7.','### 7.2')){let m=l.match(/^\| (B\d+) \|/);if(m&&f1(l))set(C,m[1],f1(l));m=l.match(/^(B(\d+)): (=.*)/);if(m)for(let k=0;k<3;k++)set(C,'BCD'[k]+m[2],shift(m[3],k,0))}
for(const l of sec('## 8.','## 9.')){const m=l.match(/^\| ([B-H]) \|/);if(m&&f1(l))for(let i=0;i<20;i++)set(P,m[1]+(5+i),shift(f1(l),0,i))}
{const l=sec('## 8.','## 9.').find(l=>l.startsWith('- F29:'));for(let i=0;i<240;i++)set(P,'F'+(29+i),shift(f1(l),0,i))}
console.log('formulas carregadas',Object.keys(F).length);
class E extends Error{}
let V={},cache={};
const val=k=>{if(k in V)return V[k];if(k in cache)return cache[k];if(!(k in F))return null;if(cache['#'+k])throw Error('circular '+k);cache['#'+k]=1;let r;try{r=ev(F[k].slice(1),k.split('!')[0]);if(r&&r.ref)r=val(r.ref[0]);if(r===null)r=0}catch(e){if(!(e instanceof E))throw e;r={err:e.message}}return cache[k]=r};
const der=x=>{if(x&&x.ref)x=x.ref.length==1?val(x.ref[0]):{a:x.ref.map(val)};if(x&&x.err)throw new E(x.err);return x};
const num=x=>{if(x===null)return 0;if(typeof x=='number')return x;if(typeof x=='boolean')return +x;const n=x.trim()===''?NaN:+x;if(isNaN(n))throw new E('#VALOR!');return n};
const ty=x=>typeof x=='number'?0:typeof x=='string'?1:2;
const cmp=(a,b)=>{if(a===null)a=typeof b=='string'?'':typeof b=='boolean'?false:0;if(b===null)b=typeof a=='string'?'':typeof a=='boolean'?false:0;if(ty(a)!=ty(b))return ty(a)-ty(b);if(ty(a)==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const bin=(o,a,b)=>{a=der(a);b=der(b);const g=(x,y)=>{if(x&&x.err)throw new E(x.err);if(y&&y.err)throw new E(y.err);switch(o){case'+':return num(x)+num(y);case'-':return num(x)-num(y);case'*':return num(x)*num(y);case'/':if(!num(y))throw new E('#DIV/0!');return num(x)/num(y);case'&':return(x??'')+''+(y??'');case'=':return cmp(x,y)==0;case'<>':return cmp(x,y)!=0;case'<':return cmp(x,y)<0;case'>':return cmp(x,y)>0;case'<=':return cmp(x,y)<=0;case'>=':return cmp(x,y)>=0}};
 if(a?.a||b?.a){const n=(a?.a||b.a).length;return{a:Array.from({length:n},(_,i)=>g(a?.a?a.a[i]:a,b?.a?b.a[i]:b))}}return g(a,b)};
const list=x=>{const r=x&&x.ref;const y=r?x.ref.map(val):x&&x.a?x.a:[x];y.forEach(v=>{if(v&&v.err)throw new E(v.err)});return r||x?.a?y.filter(v=>typeof v=='number'):y.map(num)};
const ser=(y,m,d)=>Date.UTC(y,m-1,d)/864e5+25569;const dt=s=>new Date((num(s)-25569)*864e5);
const crit=c=>{c=der(c);const m=typeof c=='string'&&c.match(/^(>=|<=|<>|>|<)(.*)/);return m?v=>typeof v=='number'&&bin(m[1],v,+m[2]):v=>v!==null&&cmp(v,c)==0};
const rate=(n,p,pv)=>{const f=r=>pv*(1+r)**n+p*((1+r)**n-1)/r;let a=1e-9,b=10;if(f(a)*f(b)>0)throw new E('#NÚM!');for(let i=0;i<200;i++){const m=(a+b)/2;f(a)*f(m)<=0?b=m:a=m}return a};
const fn={E:(...x)=>x.every(v=>{v=der(v);return!!v}),OU:(...x)=>x.map(der).some(Boolean),N:x=>{x=der(x);return typeof x=='number'?x:typeof x=='boolean'?+x:0},'ÉNÚM':x=>{const y=x?.ref?.length>1?{a:x.ref.map(val)}:x?.a?x:null;if(y)return{a:y.a.map(v=>typeof v=='number')};try{return typeof der(x)=='number'}catch{return false}},
SOMA:(...x)=>x.flatMap(list).reduce((a,b)=>a+b,0),SOMASE:(r,c,s)=>{const t=crit(c);return r.ref.reduce((z,k,i)=>{const v=val(s.ref[i]);return t(val(k))&&typeof v=='number'?z+v:z},0)},SOMASES:(s,...q)=>s.ref.reduce((z,k,i)=>{for(let j=0;j<q.length;j+=2)if(!crit(q[j+1])(val(q[j].ref[i])))return z;const v=val(k);return typeof v=='number'?z+v:z},0),
SOMARPRODUTO:x=>{x=der(x);return(x.a||[x]).reduce((a,b)=>a+(typeof b=='number'?b:0),0)},'CONT.NÚM':(...x)=>x.flatMap(r=>r.ref).filter(k=>typeof val(k)=='number').length,'CONT.VALORES':(...x)=>x.flatMap(r=>r.ref).filter(k=>val(k)!==null).length,ARRED:(x,n)=>{x=num(der(x));n=num(der(n));return Math.sign(x)*Math.round(+(Math.abs(x)*10**n).toPrecision(14))/10**n},'MÁXIMO':(...x)=>Math.max(...x.flatMap(list)),'MÍNIMO':(...x)=>{const l=x.flatMap(list);return l.length?Math.min(...l):0},'ÍNDICE':(r,i)=>{i=num(der(i));if(!r.ref[i-1])throw new E('#REF!');return{ref:[r.ref[i-1]]}},TAXA:(n,p,v)=>rate(num(der(n)),num(der(p)),num(der(v))),DATA:(y,m,d)=>ser(num(der(y)),num(der(m)),num(der(d))),ANO:x=>dt(der(x)).getUTCFullYear(),'MÊS':x=>dt(der(x)).getUTCMonth()+1,DATAM:(d,m)=>{const t=dt(der(d));return ser(t.getUTCFullYear(),t.getUTCMonth()+1+num(der(m)),t.getUTCDate())}};
function ev(src,sheet){const T=src.match(/"[^"]*"|(?:'[^']+'!)?\$?[A-Z]+\$?\d+(?::\$?[A-Z]+\$?\d+)?(?![\w(])|[A-ZÀ-Ú][A-ZÀ-Ú.]*(?=\()|\d+(?:,\d+)?|<>|<=|>=|[-+*\/&=<>();]/g);let p=0;
 const parse=l=>{const ops=[['=','<>','<','>','<=','>='],['&'],['+','-'],['*','/']];if(l==4)return un();let a=parse(l+1);while(ops[l].includes(T[p])){const o=T[p++],b=parse(l+1),q=a;a=()=>bin(o,q(),b())}return a};
 const un=()=>{if(T[p]=='-'){p++;const a=un();return()=>-num(der(a()))}const t=T[p++];if(t=='('){const a=parse(0);if(T[p++]!=')')throw Error('paren '+src);return a}if(t[0]=='"')return()=>t.slice(1,-1);if(/^\d/.test(t))return()=>+t.replace(',','.');
 if(T[p]=='('){p++;const A=[];while(T[p]!=')'){A.push(parse(0));if(T[p]==';')p++;else if(T[p]!=')')throw Error('sintaxe '+src)}p++;if(t=='SE')return()=>der(A[0]())?A[1]():A[2]?A[2]():false;if(t=='SEERRO')return()=>{try{return der(A[0]())}catch(e){if(e instanceof E)return A[1]();throw e}};if(!fn[t])throw Error('função '+t);return()=>fn[t](...A.map(a=>a()))}
 let s=sheet,r=t;const m=t.match(/^'(.+)'!(.*)/);if(m){s=m[1];r=m[2]}const[x,y]=r.replace(/\$/g,'').split(':');const k=[];const[,c1,r1]=x.match(/([A-Z])(\d+)/);const[,c2,r2]=(y||x).match(/([A-Z])(\d+)/);for(let i=+r1;i<=+r2;i++)for(let c=c1.charCodeAt();c<=c2.charCodeAt();c++)k.push(s+'!'+String.fromCharCode(c)+i);return()=>({ref:k})};
 const a=parse(0);if(p!=T.length)throw Error('sobrou '+src);const r=a();return r&&r.ref&&r.ref.length==1?r:der(r)}
const novo=()=>{V={[D+'!D2']:'Maior juro primeiro'};for(let i=0;i<20;i++){V[D+'!A'+(4+i)]=i+1;V[P+'!A'+(5+i)]=i+1}cache={}};
const inp=(s,o)=>{for(const k in o)V[s+'!'+k]=o[k];cache={}};
const div=(n,B,Dv,Ev,Fv,G,I,J)=>{const o={B,D:Dv,E:Ev,F:Fv,G,I,J};for(const k in o)if(o[k]!=null)V[D+'!'+k+(3+n)]=o[k];cache={}};
const g=(s,...c)=>c.map(k=>{const v=val(s+'!'+k);return typeof v=='number'?+v.toFixed(6):v===null?'(vazio)':v?.err??v});
const prop=(c,...x)=>{[11,12,13,14].forEach((r,i)=>{delete V[C+'!'+c+r];if(x[i]!=null)V[C+'!'+c+r]=x[i]});cache={}};
const mes=()=>inp(M,{B5:3000,B6:200,B13:900,B14:250,B15:850,B16:220,B17:130,B19:100,B26:150,B34:100});
const ct2=()=>{novo();mes();div(1,'Cartão',2400,'Sem pagar',null,null,'Não',12);div(2,'Crediário',505,'Pagando',260.1,2,'Não');div(3,'Energia',300,'Sem pagar',null,null,'Sim');div(4,'Loja',800,'Sem pagar',null,null,'Não');div(5,'Pessoa',600,'Sem pagar',null,null,'Não',0)};

let ok=0,bad=0;const eq=(n,a,b)=>{if(JSON.stringify(a)==JSON.stringify(b))ok++;else{bad++;console.log('FALHA',n,JSON.stringify(a),'esperado',JSON.stringify(b))}};
const res=()=>g(M,'B36','B37','B38','B39');const ord=n=>g(D,...Array.from({length:n},(_,i)=>'N'+(4+i)));
const cp=c=>g(C,...[15,16,17,19,20,21,22].map(r=>c+r));
const prim=(s,cs)=>{for(let i=0;i<cs.length;i++){const v=ev(cs[i],s);if(v===true)return i+1}return 0};
const T_="B5:B9;B13:B22;B26:B31;B34".split(';').map(r=>"'Meu mês'!"+r).join(';'),m="'Meu mês'!",d="'Minhas dívidas'!",c="'Comparar propostas'!";
const msgM=()=>prim(M,['CONT.VALORES('+T_+')>CONT.NÚM('+T_+')','CONT.NÚM('+m+'B5:B9)=0','CONT.NÚM('+m+'B13:B22)=0',m+'B36>0',m+'B37<0',m+'B38=""',m+'B39<0',m+'B39=0',m+'B39>0']);
const av=n=>{const r=n+3,x=a=>d+a+r;return prim(D,['E('+x('B')+'="";CONT.VALORES('+d+'C'+r+':J'+r+')>0)','CONT.VALORES('+d+'B'+r+':J'+r+')=0',x('E')+'="Quitada"','N('+x('D')+')<=0',x('E')+'=""','E('+x('E')+'="Pagando";ÉNÚM('+x('F')+')=(1=0))','E(ÉNÚM('+x('J')+');'+x('J')+'>0;'+x('J')+'<0,3)','E(ÉNÚM('+x('J')+');'+x('J')+'>20)','E(N('+x('F')+')>0;ÉNÚM('+x('M')+');N('+x('F')+')<N('+x('M')+'))',x('I')+'="Sim"',x('I')+'="Não sei"','E('+x('L')+'="Não sei";N('+x('F')+')>0;N('+x('G')+')>0;N('+x('F')+')*N('+x('G')+')<=N('+x('D')+'))',x('L')+'="Não sei"',x('L')+'="Estimativa"'])};
const msgD=()=>prim(D,[d+'B27=0','N('+m+'B36)>0','E(ÉNÚM('+m+'B39);N('+m+'B39)<=0)','E('+d+'B28>0;'+d+'D2="Maior juro primeiro")']);
const msgC=()=>prim(C,[c+'B3=""',c+'B5=""',c+'B6=""',c+'B6<0','OU('+c+'B15="Incompleta";'+c+'C15="Incompleta";'+c+'D15="Incompleta")','1=1']);
const S='Cabe nas contas informadas',X='Não cabe nas contas informadas',Neg='Não cabe: o mês já está negativo',ND='Falta completar os dados';
novo();mes();eq('01',[res(),msgM()],[[0,500,0,500],9]);
ct2();eq('02',[res(),ord(5),g(D,'K5','M5','M4','M8','B26','B27','B28'),msgD()],[[0,500,260.1,239.9],[2,3,1,5,4],[2,10.1,288,0,4605,5,2],4]);eq('02 avisos',[1,2,3,4,5,6].map(av),[0,14,10,13,0,2]);
inp(D,{D2:'Menor saldo primeiro'});eq('02s',ord(5),[5,2,1,4,3]);
const p3=()=>{ct2();inp(C,{B3:1,B7:800});prop('B',1200);prop('C',200,null,8,175);prop('D',null,15,12,150)};
p3();eq('03',[cp('B'),cp('C'),cp('D'),g(C,'B24'),msgC()],[['À vista',1200,-1200,160.1,0,X,'Menor custo total, mas não cabe'],['Parcelada',1600,-800,0,0,S,'Menor custo entre as que cabem'],['Parcelada',1815,-585,0,0,S,''],['Não dá para calcular'],6]);
ct2();inp(C,{B3:2});prop('B',480);prop('C',null,null,3,180);prop('D',null,null,1,510);eq('04',[g(C,'B6','B24'),cp('B'),cp('C'),cp('D')],[[500,520.2],['À vista',480,-25,0,0,S,'Menor custo total e cabe'],['Parcelada',540,35,0,0,S,''],['Parcelada',510,5,0,10,X,'']]);
const c5=()=>{novo();inp(M,{B5:1800,B13:1950});div(1,'X',900,'Pagando',120,null,'Não');inp(C,{B3:1,B7:600})};
c5();prop('B',400);prop('C',null,null,10,50);eq('05',[res(),ord(1),g(C,'B6'),cp('B'),cp('C'),msgM(),msgD(),msgC()],[[150,-150,120,-270],['—'],[-150],['À vista',400,-500,0,0,Neg,'Menor custo total, mas não cabe'],['Parcelada',500,-400,0,50,Neg,''],4,2,4]);
novo();inp(M,{B5:2000,B13:1800,B26:200});div(1,'X',500,'Sem pagar',null,null,'Não');inp(C,{B3:1,B7:300});prop('B',300);prop('C',null,null,10,35);eq('06',[res(),cp('B'),cp('C'),msgM(),msgD()],[[0,0,0,0],['À vista',300,-200,0,0,S,'Menor custo total e cabe'],['Parcelada',350,-150,0,35,X,''],8,3]);
novo();mes();div(1,'a',3000,'Pagando',320,12,'Não',4);div(2,'b',1500,'Pagando',300,null,'Não',5);inp(C,{B3:1});prop('B',null,null,12,190);eq('07',[res(),msgM(),g(D,'M4','M5'),g(C,'B6','B24'),cp('B')],[[0,500,620,-120],7,[120,75],[200,3840],['Parcelada',2280,-720,0,0,S,'Preencha outra proposta para comparar']]);
ct2();inp(C,{B3:1,B7:500});prop('B',719.7);prop('C',null,null,3,239.9);prop('D',null,null,3,239.91);eq('08',[cp('B'),cp('C'),cp('D')],[['À vista',719.7,-1680.3,0,0,S,'Menor custo total e cabe'],['Parcelada',719.7,-1680.3,0,0,S,'Menor custo total e cabe'],['Parcelada',719.73,-1680.27,0,.01,X,'']]);
novo();eq('09',[Object.keys(F).filter(k=>val(k)?.err).length,res(),msgM(),msgD(),msgC(),av(1)],[0,['','',0,''],2,1,1,2]);inp(M,{B5:0,B13:500});eq('09b',res()[0],500);
ct2();delete V[D+'!F5'];inp(C,{B3:1});prop('B',null,null,6);prop('C',null,null,6,100);eq('09c',[res(),cp('B'),cp('C').slice(0,2),msgM(),msgC()],[[0,500,'',''],['Incompleta','','','','','',''],['Parcelada',600],6,3]);
novo();div(1,'a',2400,'Pagando',200,null,'Não',12);div(2,'b',1200,'Pagando',100,10,'Não');div(3,'c',1200,'Sem pagar',100,null,'Não');eq('10',[g(D,'M4','L5','M6'),av(1),av(2),av(3)],[[288,'Não sei',''],9,12,13]);
const c11=()=>{ct2();inp(P,{B2:ser(2027,1,18),A29:ser(2027,1,5),B29:2,D29:160.1})};c11();eq('11a',g(P,'F6','G6'),[160.1,100]);inp(P,{A30:ser(2027,1,20),B30:2,D30:100,A31:ser(2027,2,5),B31:2,D31:260.1});for(const[a,x]of[[1,[260.1,0,520.2]],[2,[260.1,0,520.2]],[3,[0,260.1,520.2]]]){inp(P,{B2:ser(2027,a,28)});eq('11 mes '+a,g(P,'F6','G6','H6','F29'),[...x,''])}
inp(P,{B2:ser(2026,12,31),A32:ser(2026,12,31),B32:2,D32:1,A33:ser(2027,1,1),B33:2,D33:5});eq('virada do ano',g(P,'F6'),[1]);inp(P,{A268:ser(2026,12,1),B268:20,D268:7});eq('240o',g(P,'F24','H24'),[7,7]);
for(const k of['Maior juro primeiro','Menor saldo primeiro']){novo();div(1,'a',500,'Sem pagar',null,null,'Não');div(2,'b',500,'Sem pagar',null,null,'Não');inp(D,{D2:k});eq('12',ord(2),[1,2]);
novo();div(1,'a',900,'Sem pagar',null,null,'Sim',0);div(2,'b',300,'Sem pagar',null,null,'Sim');inp(D,{D2:k});eq('13',ord(2),k[1]=='a'?[1,2]:[2,1])}
ct2();for(const[j,a,o]of[[.12,7,[3,2,1,5,4]],[12,0,[2,3,1,5,4]],[0,0],[.3,0],[.45,0]]){inp(D,{J4:j});eq('14 '+j,[av(1),o?ord(5):0,g(D,'K4')[0]],[a,o||0,j])}inp(D,{J4:.12});eq('14m',g(D,'M4'),[2.88]);
ct2();for(const k in V)if(k.startsWith(M))delete V[k];cache={};eq('15',[res(),msgM(),ord(5),msgD()],[['','',260.1,''],2,[2,3,1,5,4],4]);
c5();prop('B',null,null,10,50);eq('16',[g(C,'B6'),cp('B')[5],msgC()],[[-150],Neg,4]);
novo();inp(M,{B5:2000,B13:1950,B34:100});eq('17',[res(),msgM()],[[0,-50,0,-50],5]);
ct2();inp(M,{B13:'900,00'});eq('18a',[res(),msgM()],[['','',260.1,''],1]);ct2();inp(D,{F5:'260,10'});eq('18b',[res(),msgM(),av(2)],[[0,500,'',''],6,6]);
p3();inp(C,{C11:'200,00'});eq('18c',[cp('C'),msgC()],[['Incompleta','','','','','',''],5]);
c11();inp(P,{B2:'janeiro'});eq('18d',[g(P,'F6','G6'),Object.keys(F).filter(k=>val(k)?.err).length],[['',''],0]);
c11();inp(P,{A29:'05/01/2027'});eq('18e',g(P,'F29','F6','H6'),['Complete data, número e valor.',0,160.1]);
console.log('OK',ok,'FALHAS',bad);