// Protótipo de movimento da página de vendas da Valorum (T-0048). Teste local: não publicar.
// Papéis: Lenis = rolagem suave; GSAP + ScrollTrigger = tudo o que segue a rolagem;
// Framer Motion = entradas, hover, clique e estados; CSS/SVG = brilho, pulso e anel do emblema.
// Textos: todos da página de vendas aprovada (06_MARKETING/landing/index.html).
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, MotionConfig, useMotionValue, useSpring, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import simbolo from './assets/symbol.svg';

gsap.registerPlugin(ScrollTrigger);

const MOLA = { type: 'spring', stiffness: 140, damping: 18 };
const SAIDA = [0.16, 1, 0.3, 1];
const semMovimento = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Lenis sincronizado com o relógio do GSAP ---------- */
function useRolagemSuave() {
  useEffect(() => {
    if (semMovimento()) return;
    const lenis = new Lenis({ lerp: 0.08, smoothWheel: true, autoRaf: false });
    window.__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const passo = (t) => lenis.raf(t * 1000);
    gsap.ticker.add(passo);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(passo); lenis.destroy(); delete window.__lenis; };
  }, []);
}

const irPara = (sel) => (e) => {
  e.preventDefault();
  const alvo = document.querySelector(sel);
  if (window.__lenis) window.__lenis.scrollTo(alvo, { offset: -40, duration: 1.6 });
  else alvo?.scrollIntoView();
};

/* ---------- Coreografia de rolagem (GSAP) ---------- */
function useCoreografia() {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const heroT = { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true };
      // Parallax em camadas: brilhos a 0,2x, texto a 1x, telas a 1,2x com rotação ligada à rolagem.
      gsap.to('.hero .brilho', { y: () => window.innerHeight * 0.8, ease: 'none', scrollTrigger: heroT });
      gsap.to('.telas', { y: () => -window.innerHeight * 0.2, ease: 'none', scrollTrigger: heroT });
      gsap.utils.toArray('.tela-giro').forEach((el, i) => {
        gsap.fromTo(el, { rotateX: 10, rotateY: -16 + i * 6, rotateZ: -2 + i * 2 },
          { rotateX: -6, rotateY: 8 - i * 4, rotateZ: 0, ease: 'none', scrollTrigger: heroT });
      });
      gsap.to('.hero-texto', { opacity: 0.2, ease: 'none', scrollTrigger: { ...heroT, start: '35% top' } });

      // Barra de progresso.
      gsap.to('.progresso i', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: true } });

      // Transição entre seções: cortina (clip-path) na que entra, recuo de profundidade na que sai.
      const secoes = gsap.utils.toArray('.sec');
      secoes.forEach((sec, i) => {
        gsap.fromTo(sec, { clipPath: 'inset(10% 5% 0% 5% round 56px)' },
          { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'top 15%', scrub: true } });
        const anterior = i === 0 ? document.querySelector('.hero-miolo') : secoes[i - 1].querySelector('.miolo');
        gsap.fromTo(anterior, { scale: 1, opacity: 1 }, {
          scale: 0.96, opacity: 0.75, ease: 'none', immediateRender: false,
          scrollTrigger: { trigger: sec, start: 'top bottom', end: 'top top', scrub: true },
        });
        const sobe = sec.querySelectorAll('[data-sobe]');
        if (sobe.length) gsap.from(sobe, { y: 90, opacity: 0, stagger: 0.12, ease: 'none', scrollTrigger: { trigger: sec, start: 'top 90%', end: 'top 25%', scrub: true } });
      });

      // Parallax dentro das seções (data-vel = velocidade relativa).
      gsap.utils.toArray('[data-vel]').forEach((el) => {
        const d = (parseFloat(el.dataset.vel) - 1) * 260;
        gsap.fromTo(el, { y: d }, { y: -d, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
      });

      // Linhas e gráficos desenhados pela rolagem.
      gsap.utils.toArray('[data-desenha]').forEach((p) => {
        gsap.fromTo(p, { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: p.closest('svg'), start: 'top 90%', end: 'bottom 50%', scrub: true } });
      });
      gsap.utils.toArray('.barras').forEach((b) => {
        gsap.fromTo(b.querySelectorAll('i'), { scaleY: 0.04 }, { scaleY: 1, stagger: 0.06, ease: 'none', scrollTrigger: { trigger: b, start: 'top 95%', end: 'top 45%', scrub: true } });
      });
      gsap.utils.toArray('.rodape-marca').forEach((m) => {
        gsap.fromTo(m, { letterSpacing: '0.6em', opacity: 0.2 }, { letterSpacing: '0.18em', opacity: 1, ease: 'none', scrollTrigger: { trigger: m, start: 'top bottom', end: 'bottom 85%', scrub: true } });
      });
    });
    return () => mm.revert();
  }, []);
}

/* ---------- Peças ---------- */
function Magnetico({ children, href = '#', claro = false }) {
  const ref = useRef(null);
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, MOLA), sy = useSpring(y, MOLA);
  const satX = useTransform(sx, (v) => v * 0.7), satY = useTransform(sy, (v) => v * 0.7);
  const [perto, setPerto] = useState(false);
  const mover = (e) => {
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.32);
    y.set((e.clientY - r.top - r.height / 2) * 0.32);
  };
  return (
    <motion.a ref={ref} href={href} onClick={(e) => e.preventDefault()} className={'mag' + (claro ? ' mag-claro' : '')}
      style={{ x: sx, y: sy }} onMouseMove={mover} onMouseEnter={() => setPerto(true)}
      onMouseLeave={() => { x.set(0); y.set(0); setPerto(false); }} whileTap={{ scale: 0.95 }}>
      <span className="mag-txt">{children}</span>
      <motion.span className="satelite" style={{ x: satX, y: satY }} animate={{ rotate: perto ? 45 : 0, scale: perto ? 1.15 : 1 }} transition={MOLA}>↗</motion.span>
    </motion.a>
  );
}

function Palavras({ texto, atraso = 0, classe = '' }) {
  return texto.split(' ').map((p, i) => (
    <span className={'palavra ' + classe} key={i}>
      <motion.span initial={{ y: '115%' }} animate={{ y: '0%' }} transition={{ duration: 1.2, ease: SAIDA, delay: atraso + i * 0.09 }}>{p}</motion.span>
    </span>
  ));
}

function Emblema({ grande = false }) {
  return (
    <div className={'emblema' + (grande ? ' emblema-g' : '')}>
      <svg className="anel" viewBox="0 0 200 200" aria-hidden="true">
        <circle cx="100" cy="100" r="96" pathLength="1" />
        <circle className="anel-2" cx="100" cy="100" r="84" pathLength="1" />
      </svg>
      <img src={simbolo} alt="" className="simbolo" />
      <span className="simbolo-brilho" style={{ '--simb': `url(${simbolo})` }} />
    </div>
  );
}

const Rotulo = ({ n, children, claro }) => (
  <p className={'rotulo' + (claro ? ' rotulo-claro' : '')} data-sobe><span>{n}</span>{children}</p>
);

function Cartao({ children, className = '' }) {
  return (
    <motion.article className={'cartao ' + className} whileHover={{ y: -10, scale: 1.015 }} transition={MOLA}>
      {children}
    </motion.article>
  );
}

/* ---------- Seções ---------- */
function Topo() {
  return (
    <motion.nav className="topo" initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ ...MOLA, delay: 0.3 }}>
      <a className="marca" href="#inicio" onClick={irPara('#inicio')}>VALORUM</a>
      <div className="topo-links">
        <a href="#funcionalidades" onClick={irPara('#funcionalidades')}>Funcionalidades</a>
        <a href="#beneficios" onClick={irPara('#beneficios')}>Benefícios</a>
        <a href="#privacidade" onClick={irPara('#privacidade')}>Privacidade</a>
        <a href="#perguntas" onClick={irPara('#perguntas')}>Perguntas</a>
      </div>
      <motion.a href="#" onClick={(e) => e.preventDefault()} className="entrar" whileHover={{ y: -2 }} transition={MOLA}>Entrar</motion.a>
      <span className="progresso"><i /></span>
    </motion.nav>
  );
}

function TelaMes() {
  return (
    <div className="tela">
      <div className="tela-cab"><span>Visão do mês</span><b>Dez</b></div>
      <p className="tela-rot">Sobra do mês</p>
      <p className="tela-valor">R$ 1.350</p>
      <svg className="mini" viewBox="0 0 300 70" preserveAspectRatio="none" aria-hidden="true">
        <path className="mini-linha" pathLength="1" d="M0 58 C30 52 50 40 80 44 S130 30 160 32 S220 14 250 18 S290 8 300 6" />
      </svg>
      <ul className="tela-linhas">
        <li><span>Receitas</span><b>R$ 6.200</b></li>
        <li><span>Despesas</span><b>R$ 4.850</b></li>
        <li><span>Custos fixos</span><b>R$ 3.100</b></li>
      </ul>
    </div>
  );
}
function TelaPatrimonio() {
  const fatias = [[48, 'Renda fixa', '#D4A853'], [32, 'Ações', '#8FA3C0'], [20, 'FIIs', '#F8FAFC']];
  let acc = 0;
  return (
    <div className="tela">
      <div className="tela-cab"><span>Patrimônio</span><b>2026</b></div>
      <p className="tela-rot">Evolução registrada</p>
      <p className="tela-valor">R$ 84.200</p>
      <div className="rosca-linha">
        <svg className="rosca" viewBox="0 0 42 42" aria-hidden="true">
          {fatias.map(([v, , c], i) => {
            const el = <circle key={i} cx="21" cy="21" r="15.9" pathLength="100" stroke={c} strokeDasharray={`${v - 1.5} ${101.5 - v}`} strokeDashoffset={-acc} style={{ animationDelay: 1.4 + i * 0.25 + 's' }} />;
            acc += v; return el;
          })}
        </svg>
        <ul className="legenda">{fatias.map(([v, n, c]) => <li key={n}><i style={{ background: c }} />{n}<b>{v}%</b></li>)}</ul>
      </div>
    </div>
  );
}
function TelaCartoes() {
  return (
    <div className="tela">
      <div className="tela-cab"><span>Cartões</span><b>Jan</b></div>
      <div className="cartao-fisico"><span>Seu cartão</span><em>•••• ••••</em></div>
      <ul className="tela-linhas">
        <li><span>Notebook</span><b>3/10</b></li>
        <li><span>Geladeira</span><b>6/12</b></li>
        <li className="total"><span>Total em janeiro</span><b>R$ 1.180</b></li>
      </ul>
    </div>
  );
}

function Hero() {
  const telas = [TelaMes, TelaPatrimonio, TelaCartoes];
  return (
    <header className="hero" id="inicio">
      <div className="hero-miolo">
        <span className="brilho b1" /><span className="brilho b2" /><span className="brilho b3" />
        <div className="hero-texto">
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.4, ease: SAIDA }}>
            <Emblema />
          </motion.div>
          <motion.p className="selo" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ ...MOLA, delay: 0.9 }}>
            <span className="pulso" /> Acesso por convite
          </motion.p>
          <h1>
            <span className="linha"><Palavras texto="Seu patrimônio à vista," atraso={0.5} /></span>
            <span className="linha ouro"><Palavras texto="mês a mês" atraso={0.85} /></span>
          </h1>
          <motion.p className="hero-sub" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: SAIDA, delay: 1.25 }}>
            Controle financeiro e patrimonial pessoal, visual e sem planilha: meses, cartões, investimentos e planejamento no mesmo lugar.
          </motion.p>
          <motion.div className="hero-acoes" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: SAIDA, delay: 1.45 }}>
            <Magnetico>Solicitar convite</Magnetico>
            <span className="hero-nota">Individual. Cada pedido é analisado antes da liberação.</span>
          </motion.div>
        </div>
        <div className="telas">
          {telas.map((T, i) => (
            <div className={'tela-giro t' + i} key={i}>
              <motion.div className="tela-cartao" initial={{ opacity: 0, y: 120, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ ...MOLA, delay: 0.9 + i * 0.22 }} whileHover={{ y: -14, scale: 1.03 }}>
                <T />
              </motion.div>
            </div>
          ))}
          <p className="aviso">Representação ilustrativa das telas; valores fictícios</p>
        </div>
        <motion.div className="role" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2 }}>
          <span>Role</span><i />
        </motion.div>
      </div>
    </header>
  );
}

function ComoComecar() {
  const etapas = [
    ['↗', 'Etapa 1', 'Solicite o convite', 'Na tela de entrada do app, escolha “Solicitar convite”, cadastre-se e confirme seu e-mail.'],
    ['→', 'Etapa 2', 'Ative sua conta', 'Entre e clique em “Solicitar acesso”. Com o pedido aprovado, escolha seu nome de usuário.'],
    ['↘', 'Etapa 3', 'Acompanhe mês a mês', 'Registre receitas, despesas, cartões e investimentos e acompanhe o ano no consolidado dos meses.'],
  ];
  return (
    <section className="sec sec-a" id="comecar">
      <div className="miolo">
        <Rotulo n="01">Etapas</Rotulo>
        <h2 data-sobe>Como <em>começar</em></h2>
        <div className="etapas">
          {etapas.map(([seta, et, t, d], i) => (
            <div data-sobe key={i}>
              <Cartao className="etapa">
                <span className="etapa-seta">{seta}</span>
                <span className="etapa-n">{et}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </Cartao>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Conheca() {
  const meses = 'JFMAMJJASOND'.split('');
  const alturas = [38, 46, 42, 55, 50, 61, 58, 66, 63, 72, 70, 80];
  return (
    <section className="sec sec-b" id="sobre">
      <div className="miolo">
        <Rotulo n="02">Sobre a Valorum</Rotulo>
        <div className="sobre-grade">
          <h2 data-sobe>Conheça a <em>Valorum</em></h2>
          <p className="sobre-txt" data-sobe>A Valorum é um app de controle financeiro e patrimonial pessoal. Não é banco, não movimenta dinheiro, não administra recursos nem faz recomendação de investimento. Também não pede a senha do seu banco: é você quem registra receitas, despesas, cartões e investimentos.</p>
        </div>
        <div className="grafico-largo" data-vel="1.12">
          <svg viewBox="0 0 1200 220" preserveAspectRatio="none" aria-hidden="true">
            <defs><linearGradient id="g-ouro" x1="0" x2="1"><stop offset="0" stopColor="#C99E4C" stopOpacity=".2" /><stop offset=".5" stopColor="#D4A853" /><stop offset="1" stopColor="#F4DFA8" /></linearGradient></defs>
            {[40, 100, 160].map((y) => <line key={y} x1="0" x2="1200" y1={y} y2={y} className="grade-linha" />)}
            <path data-desenha pathLength="1" className="linha-ouro" d="M0 190 C80 180 140 160 220 165 S360 130 440 128 S600 100 680 104 S840 70 920 64 S1100 30 1200 22" />
            <path data-desenha pathLength="1" className="linha-fina" d="M0 205 C120 200 200 190 300 186 S520 170 620 168 S860 150 960 142 S1120 128 1200 120" />
          </svg>
          <span className="grafico-nota">Gráfico ilustrativo; valores fictícios</span>
        </div>
        <div className="tres">
          <div data-sobe><Cartao>
            <h3>12 meses na mesma visão</h3>
            <p>O consolidado dos meses reúne renda, gastos, patrimônio e saldo de cada mês do ano em uma tabela.</p>
            <div className="barras">{meses.map((m, i) => <span key={i}><i style={{ height: alturas[i] + '%' }} /><b>{m}</b></span>)}</div>
          </Cartao></div>
          <div data-sobe><Cartao>
            <h3>Funciona sem internet</h3>
            <p>Depois do primeiro acesso no aparelho, a cópia local abre offline. Se a conexão cair com o app aberto, as alterações são enviadas quando ela volta, com a sincronização automática ligada. Se você abriu pelo Acesso offline, entre de novo com internet para sincronizar.</p>
            <p className="estado"><span className="pulso" /> Acesso offline</p>
          </Cartao></div>
          <div data-sobe><Cartao>
            <h3>Cópia local cifrada</h3>
            <p>Os dados guardados no aparelho ficam cifrados com uma chave derivada da sua senha.</p>
            <svg className="cadeado" viewBox="0 0 64 64" aria-hidden="true"><rect x="12" y="28" width="40" height="28" rx="6" /><path d="M20 28v-8a12 12 0 0 1 24 0v8" /><circle cx="32" cy="42" r="3.5" /></svg>
          </Cartao></div>
        </div>
      </div>
    </section>
  );
}

const MODULOS = [
  { n: '01', t: 'Meses e lançamentos', d: 'Receitas, custos fixos, custos variáveis e compras parceladas, com o previsto e o real de cada item.',
    cab: 'Contas de dezembro', itens: [['Aluguel', 'Custo fixo', 'Pago'], ['Mercado', 'Custo variável', 'Pago'], ['Notebook', 'Compra parcelada', 'Pendente']] },
  { n: '02', t: 'Patrimônio e investimentos', d: 'Ações, FIIs e renda fixa, evolução patrimonial, proventos e um simulador de renda e aportes. Você informa quantidades e valores.',
    cab: 'Proventos do mês', itens: [['Fundo imobiliário', 'Dia 14', 'Recebido'], ['Ação · dividendos', 'Dia 22', 'Previsto'], ['Ação · juros sobre capital', 'Data a definir', 'A definir']] },
  { n: '03', t: 'Cartões e compras parceladas', d: 'Cadastre seus cartões, registre compras parceladas e veja as parcelas nos meses seguintes.',
    cab: 'Parcelas em janeiro', itens: [['Notebook', 'Parcela 3 de 10', 'Pendente'], ['Geladeira', 'Parcela 6 de 12', 'Pendente'], ['Curso on-line', 'Parcela 4 de 4', 'Paga']] },
  { n: '04', t: 'Planejamento e checklist', d: 'Projeção mês a mês com o cenário que você define e um checklist do mês com três perguntas de hábito.',
    cab: 'Checklist do mês', itens: [['Eu me paguei primeiro assim que o dinheiro caiu?', '', 'Marcado'], ['Aceitei viver 3 degraus abaixo este mês sem compensações emocionais?', '', 'Marcado'], ['Reinvesti todos os dividendos e juros que recebi?', '', 'A marcar']] },
];
const tom = (s) => (/Pago|Paga|Recebido|Marcado/.test(s) ? 'ok' : /Pendente|Previsto/.test(s) ? 'pend' : 'neutro');

function Funcionalidades() {
  const [ativo, setAtivo] = useState(0);
  const m = MODULOS[ativo];
  return (
    <section className="sec sec-a" id="funcionalidades">
      <div className="miolo">
        <Rotulo n="03">Funcionalidades</Rotulo>
        <h2 data-sobe>O mês e o patrimônio na <em>mesma plataforma</em></h2>
        <p className="sec-sub" data-sobe>Quatro módulos sobre a mesma base de meses. Passe o mouse ou toque em cada um para ver um exemplo da tela.</p>
        <div className="func" data-sobe>
          <div className="func-lista">
            {MODULOS.map((x, i) => (
              <button key={x.n} className={'func-item' + (i === ativo ? ' on' : '')} onMouseEnter={() => setAtivo(i)} onFocus={() => setAtivo(i)} onClick={() => setAtivo(i)}>
                {i === ativo && <motion.span layoutId="func-destaque" className="func-fundo" transition={MOLA} />}
                <span className="func-n">{x.n}</span>
                <span className="func-t">{x.t}</span>
                <motion.span className="func-seta" animate={{ rotate: i === ativo ? 45 : 0 }} transition={MOLA}>↗</motion.span>
                <AnimatePresence initial={false}>
                  {i === ativo && (
                    <motion.span className="func-d" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease: SAIDA }}>
                      <span>{x.d}</span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            ))}
          </div>
          <div className="func-palco">
            <motion.div className="flutua" layout transition={MOLA}>
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div key={m.n} className="flutua-miolo" initial={{ opacity: 0, y: 40, rotateX: -12, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, rotateX: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, y: -30, filter: 'blur(6px)' }} transition={{ duration: 0.55, ease: SAIDA }}>
                  <div className="flutua-cab"><b>{m.cab}</b><span>Exemplo ilustrativo</span></div>
                  <ul>
                    {m.itens.map(([a, b, s], k) => (
                      <motion.li key={k} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ ...MOLA, delay: 0.12 + k * 0.08 }}>
                        <span className="li-t">{a}{b && <small>{b}</small>}</span>
                        <span className={'etiqueta ' + tom(s)}>{s}</span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </motion.div>
            <span className="flutua-sombra" />
          </div>
        </div>
      </div>
    </section>
  );
}

const BENEFICIOS = [
  ['Sem planilha, sem fórmula', [['Lançamento em poucos campos', 'Valor, descrição, data e categoria. O app faz as contas.'], ['Gráficos prontos', 'Distribuição da renda e sobra do mês sem montar nada.'], ['O ano em uma tabela', 'O consolidado mostra cada mês do ano com renda, gastos e saldo.']]],
  ['Seus cartões, organizados', [['Cadastre seus cartões', 'O app pede só os quatro últimos dígitos do cartão.'], ['Compras parceladas', 'Informe o número de parcelas e o valor de cada uma.'], ['Parcelas nos próximos meses', 'Veja quanto já está comprometido antes de o mês chegar.']]],
  ['Cópia local cifrada com a sua senha', [['No aparelho, criptografada', 'Ela abre só com a sua senha, também sem internet.'], ['Backup protegido', 'Exporte uma cópia cifrada com uma senha que você escolhe.'], ['Ocultar valores', 'Esconda os totais da tela com um toque. Campos de edição continuam visíveis.']]],
];

function Beneficios() {
  const [[i, dir], set] = useState([0, 1]);
  const ir = (d) => set(([a]) => [(a + d + BENEFICIOS.length) % BENEFICIOS.length, d]);
  const [titulo, itens] = BENEFICIOS[i];
  return (
    <section className="sec sec-b" id="beneficios">
      <div className="miolo">
        <Rotulo n="04">Benefícios</Rotulo>
        <div className="ben-topo">
          <h2 data-sobe>Benefícios da <em>Valorum</em></h2>
          <div className="ben-ctrl" data-sobe>
            <motion.button className="seta-btn" aria-label="Anterior" onClick={() => ir(-1)} whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }} transition={MOLA}>←</motion.button>
            <span className="ben-cont">{String(i + 1).padStart(2, '0')} / {String(BENEFICIOS.length).padStart(2, '0')}</span>
            <motion.button className="seta-btn" aria-label="Próximo" onClick={() => ir(1)} whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }} transition={MOLA}>→</motion.button>
          </div>
        </div>
        <div className="ben-palco" data-sobe>
          <AnimatePresence mode="wait" custom={dir} initial={false}>
            <motion.div key={i} className="ben-slide" custom={dir}
              variants={{ entra: (d) => ({ x: d * 220, opacity: 0, scale: 0.94 }), fica: { x: 0, opacity: 1, scale: 1 }, sai: (d) => ({ x: d * -220, opacity: 0, scale: 0.94, transition: { duration: 0.28, ease: [0.4, 0, 1, 1] } }) }}
              initial="entra" animate="fica" exit="sai" transition={MOLA}>
              <h3 className="ben-titulo">{titulo}</h3>
              <div className="ben-itens">
                {itens.map(([t, d], k) => (
                  <Cartao key={k} className="ben-item">
                    <span className="ben-n">{String(k + 1).padStart(2, '0')}</span>
                    <h4>{t}</h4><p>{d}</p>
                  </Cartao>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="pontos">
          {BENEFICIOS.map((_, k) => (
            <button key={k} aria-label={'Ir para ' + (k + 1)} onClick={() => set([k, k > i ? 1 : -1])}>
              {k === i && <motion.span layoutId="ponto" className="ponto-on" transition={MOLA} />}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function Privacidade() {
  const itens = [
    ['Sem senha do banco', 'Nada é puxado da sua conta bancária. Você decide o que registrar.'],
    ['Funciona offline', 'Abra e edite sem conexão. O que ainda não foi sincronizado existe só no aparelho, e limpar o navegador apaga a cópia do aparelho: exporte um backup antes.'],
    ['Backup protegido', 'Exporte e importe uma cópia cifrada, com senha de backup de 12 a 128 caracteres. Guarde bem essa senha.'],
    ['Acesso individual', 'Conta individual, liberada por convite e com e-mail confirmado.'],
  ];
  return (
    <section className="sec sec-claro" id="privacidade">
      <div className="miolo">
        <Rotulo n="05" claro>Privacidade</Rotulo>
        <div className="priv-grade">
          <div>
            <h2 data-sobe>No seu aparelho, <em>cifrado por senha</em></h2>
            <p className="priv-intro" data-sobe>Você registra seus lançamentos, sem conectar conta bancária. A cópia guardada no aparelho é criptografada. Para sincronizar, uma cópia vai para a nuvem, vinculada à sua conta.</p>
          </div>
          <div className="priv-caixa" data-sobe>
            <p className="priv-cab"><span className="pulso" /> Cifrado no aparelho</p>
            <p>Criptografia AES-GCM de 256 bits na cópia local, com chave derivada da sua senha (PBKDF2, 600 mil iterações). A chave fica só na memória enquanto o app está aberto. Hoje o cadastro aceita senhas de 6 a 8 caracteres, e uma senha curta reduz essa proteção. Use uma que você não usa em outros serviços.</p>
            <p className="priv-nuvem">Na nuvem: a cópia sincronizada fica vinculada à sua conta, e quem opera o serviço tem acesso técnico a ela. Guarde o código de recuperação que o app mostra no primeiro acesso à versão atual: se você perder a senha e também esse código, os dados da nuvem não poderão ser recuperados. A sincronização automática vem ligada, e você pode desligá-la no app. Ela só envia dados depois que você entra com internet.</p>
          </div>
        </div>
        <div className="quatro">
          {itens.map(([t, d], k) => (
            <div data-sobe key={k}><Cartao className="cartao-claro"><span className="ben-n">{String(k + 1).padStart(2, '0')}</span><h3>{t}</h3><p>{d}</p></Cartao></div>
          ))}
        </div>
      </div>
    </section>
  );
}

const PERGUNTAS = [
  ['A Valorum é um banco?', ['Não. É um app de controle financeiro e patrimonial. Não guarda dinheiro, não emite cartão e não faz transações: você registra e acompanha.']],
  ['A Valorum recomenda investimentos?', ['Não. Não administra recursos nem faz recomendação de investimento.', 'O planejador de renda e aportes é uma simulação com os números que você informa. Ele não prevê nem garante resultado.']],
  ['Preciso informar a senha do meu banco?', ['Não. Receitas, despesas, cartões e investimentos são registrados por você. Nada é puxado da sua conta bancária.']],
  ['Funciona sem internet?', ['Sim. Depois do primeiro acesso no aparelho, a cópia local abre offline.', 'Se a conexão cair com o app aberto, as alterações são enviadas quando ela volta, com a sincronização automática ligada. Se você abriu pelo Acesso offline, entre de novo com internet para sincronizar. Limpar o navegador apaga os dados do aparelho. Exporte um backup antes de fazer isso ou de trocar de aparelho.']],
  ['Como consigo acesso?', ['O acesso é individual e por convite. Cada pedido é analisado antes da liberação.', 'Na tela de entrada do app, escolha “Solicitar convite”, cadastre-se e confirme o e-mail. Depois entre e clique em “Solicitar acesso”.']],
  ['Quanto custa?', ['O preço ainda não foi definido. Pedir convite não gera nenhuma cobrança.']],
  ['Meus dados ficam protegidos?', ['A cópia no aparelho é criptografada com uma chave derivada da sua senha.', 'No aparelho, a chave é derivada da sua senha. Hoje o cadastro aceita senhas de 6 a 8 caracteres, e uma senha curta reduz essa proteção. Na nuvem, os dados ficam vinculados à sua conta, e quem opera o serviço tem acesso técnico a eles. Você pode desligar a sincronização automática no app. Guarde o código de recuperação que o app mostra no primeiro acesso à versão atual: se você perder a senha e também esse código, os dados da nuvem não poderão ser recuperados.']],
];

function Perguntas() {
  const [aberta, setAberta] = useState(-1);
  return (
    <section className="sec sec-a" id="perguntas">
      <div className="miolo estreito">
        <Rotulo n="06">Perguntas frequentes</Rotulo>
        <h2 data-sobe>Perguntas <em>frequentes</em></h2>
        <div className="faq" data-sobe>
          {PERGUNTAS.map(([p, r], k) => {
            const on = k === aberta;
            return (
              <div className={'faq-item' + (on ? ' on' : '')} key={k}>
                <button className="faq-p" aria-expanded={on} onClick={() => setAberta(on ? -1 : k)}>
                  <span>{p}</span>
                  <motion.span className="faq-mais" animate={{ rotate: on ? 135 : 0 }} transition={MOLA}>+</motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div className="faq-r" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.55, ease: SAIDA }}>
                      <motion.div initial={{ y: -12 }} animate={{ y: 0 }} exit={{ y: -12 }} transition={{ duration: 0.55, ease: SAIDA }}>
                        {r.map((t, j) => <p key={j}>{t}</p>)}
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Rodape() {
  return (
    <footer className="sec sec-rodape" id="rodape">
      <div className="miolo">
        <span className="brilho b4" />
        <div className="rodape-cta">
          <p className="rotulo" data-sobe><span>07</span>Comece pelo convite</p>
          <h2 data-sobe>Assuma o controle do seu <em>futuro patrimonial</em></h2>
          <p className="sec-sub" data-sobe>O pedido é feito na tela de entrada do app: escolha “Solicitar convite”, cadastre-se e confirme seu e-mail. Esta página não pede seu e-mail.</p>
          <div className="rodape-acoes" data-sobe>
            <Magnetico>Solicitar convite</Magnetico>
            <span className="hero-nota">Já tem conta? <a href="#" onClick={(e) => e.preventDefault()}>Entrar em valorumdash.com.br ↗</a></span>
          </div>
        </div>
        <div className="rodape-colunas">
          <div><h3>Soluções</h3><a href="#funcionalidades" onClick={irPara('#funcionalidades')}>Meses e lançamentos</a><a href="#funcionalidades" onClick={irPara('#funcionalidades')}>Patrimônio</a><a href="#funcionalidades" onClick={irPara('#funcionalidades')}>Cartões</a><a href="#funcionalidades" onClick={irPara('#funcionalidades')}>Planejamento</a></div>
          <div><h3>Empresa</h3><a href="#sobre" onClick={irPara('#sobre')}>Sobre a Valorum</a><a href="#privacidade" onClick={irPara('#privacidade')}>Privacidade</a><a href="#" onClick={(e) => e.preventDefault()}>Identificação do fornecedor</a></div>
        </div>
        <div className="rodape-marca-bloco">
          <Emblema grande />
          <p className="rodape-marca">VALORUM</p>
          <p className="rodape-sub">Controle financeiro e patrimonial</p>
        </div>
        <p className="rodape-fim">Protótipo local de movimento · não publicado · valores fictícios</p>
      </div>
    </footer>
  );
}

export default function App() {
  useRolagemSuave();
  useCoreografia();
  return (
    <MotionConfig reducedMotion="user">
      <Topo />
      <main>
        <Hero />
        <ComoComecar />
        <Conheca />
        <Funcionalidades />
        <Beneficios />
        <Privacidade />
        <Perguntas />
        <Rodape />
      </main>
    </MotionConfig>
  );
}
