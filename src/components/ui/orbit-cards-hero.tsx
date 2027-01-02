import { useLayoutEffect, useRef, type CSSProperties } from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { TRANSLATIONS } from '../../data/translations';

// Load Newsreader & Inter cleanly from Google Fonts (already fast & reliable)
const CSS = `
:where(.oh *){box-sizing:border-box;margin:0;padding:0}
.oh{position:relative;width:100%;height:calc(940px * var(--oh-s,1));overflow:hidden;background:#fbfaf7;color:#111;border-bottom:1px solid rgba(0,0,0,.06)}
html[data-shift="night"] .oh{background:#121212;color:#f5f5f3;border-bottom-color:rgba(255,255,255,.09)}
.oh .oh-stage{position:absolute;left:0;top:0;width:1440px;height:940px;transform:scale(var(--oh-s,1));transform-origin:0 0;font-family:"Plus Jakarta Sans",system-ui,sans-serif;color:inherit;-webkit-font-smoothing:antialiased;line-height:normal;letter-spacing:normal;text-align:left;font-weight:400}
.oh a,.oh button{color:inherit;text-decoration:none}
.oh .abs{position:absolute}

/* headline */
.oh .h1{left:0;right:0;top:112px;text-align:center;font-family:"Newsreader",Georgia,serif;color:#121212}
html[data-shift="night"] .oh .h1{color:#ffffff}
.oh .h1 .l1{display:block;font-weight:500;font-size:100px;line-height:86px;letter-spacing:-.055em}
.oh .h1 .l2{display:block;font-style:italic;font-weight:400;font-size:96px;line-height:86px;letter-spacing:-.045em}
.oh .sub{left:0;right:0;top:304px;text-align:center;font-size:16.5px;line-height:23px;color:#76746f;letter-spacing:-.01em;max-width:620px;margin:0 auto}
html[data-shift="night"] .oh .sub{color:rgba(255,255,255,.62)}
.oh .btn{top:376px;height:48px;border-radius:24px;display:inline-flex;align-items:center;justify-content:center;gap:9px;font-size:15px;font-weight:600;letter-spacing:-.015em;cursor:pointer;border:0;transition:transform .25s cubic-bezier(.3,1.4,.5,1),opacity .2s}
.oh .btn:active{transform:scale(.97)}
.oh .go{left:545px;width:182px;background:#141414;color:#fff;box-shadow:0 10px 24px -12px rgba(0,0,0,.5)}
html[data-shift="night"] .oh .go{background:#ffffff;color:#121212}
.oh .watch{left:742px;width:154px;background:#fdfcfa;color:#141414;box-shadow:inset 0 0 0 1px #e6e4df,0 6px 18px -12px rgba(0,0,0,.18)}
html[data-shift="night"] .oh .watch{background:rgba(255,255,255,.08);color:#fff;box-shadow:inset 0 0 0 1px rgba(255,255,255,.18)}
.oh .btn svg{width:15px;height:15px;transition:transform .3s cubic-bezier(.3,1.4,.5,1)}
.oh .go:hover svg{transform:translateX(3px)}

/* centre: portrait inside 3D orbit of curved glass cards */
.oh .scene{left:0;top:0;width:1440px;height:940px;perspective:1980px;perspective-origin:907px 710px;pointer-events:none}
.oh .world{position:absolute;inset:0;transform-style:preserve-3d}
.oh .man{position:absolute;left:430px;top:432px;width:580px;height:520px;object-fit:contain;object-position:bottom center;max-width:none;transform:translateZ(0);filter:contrast(1.06)}
.oh .ringwrap{position:absolute;left:729px;top:650px;width:0;height:0;transform-style:preserve-3d}
.oh .orb{position:absolute;left:0;top:0;transform-style:preserve-3d;transform:rotateX(15.7deg) rotateZ(-2.8deg)}
.oh .spin,.oh .pnl{position:absolute;left:0;top:0;transform-style:preserve-3d}
.oh .path{position:absolute;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(30,30,30,.15);clip-path:inset(0 0 50% 0)}
html[data-shift="night"] .oh .path{box-shadow:inset 0 0 0 1px rgba(255,255,255,.18)}
.oh .st{position:absolute;overflow:hidden;transition:opacity .5s}
.oh .pn{position:absolute;left:0;top:0;border-radius:14px;overflow:hidden}
.oh .pn.glass{background:linear-gradient(100deg,#efefed,#f8f8f7 42%,#e3e3e1);box-shadow:inset 0 0 0 1px #fff,inset 0 -14px 24px rgba(0,0,0,.04)}
html[data-shift="night"] .oh .pn.glass{background:linear-gradient(100deg,#1d1d20,#26262a 45%,#1a1a1d);box-shadow:inset 0 0 0 1px rgba(255,255,255,.16)}
.oh .pn.tile{background:#ccc center/cover no-repeat;box-shadow:inset 0 0 0 2px rgba(255,255,255,.6)}
.oh .pn.drk{background:linear-gradient(90deg,#242426,#58585c 65%,#bdbdc2)}
.oh .pn .ct{position:absolute;inset:0;transition:opacity .35s}
.oh .bk .pn .ct{opacity:0}
.oh .bk .pn,.oh .bk .pn.tile,.oh .bk .pn.drk{background:#e9e8e5!important;box-shadow:none}
html[data-shift="night"] .oh .bk .pn,html[data-shift="night"] .oh .bk .pn.tile,html[data-shift="night"] .oh .bk .pn.drk{background:#1c1c1e!important;box-shadow:none}
.oh .pn i{position:absolute;left:18px;top:50%;width:26px;height:26px;margin-top:-13px;border-radius:8px;display:grid;place-items:center;font-style:normal;font-size:11px;font-weight:800;color:#fff;box-shadow:inset 0 1px 0 rgba(255,255,255,.4)}
.oh .pn b{position:absolute;left:54px;font-size:18.5px;font-weight:700;letter-spacing:-.025em;color:#141414;line-height:20px}
html[data-shift="night"] .oh .pn b{color:#ffffff}
.oh .pn small{position:absolute;left:54px;font-size:10.5px;color:#74736f;letter-spacing:-.005em;white-space:nowrap}
html[data-shift="night"] .oh .pn small{color:rgba(255,255,255,.62)}
.oh .ic-g{background:linear-gradient(150deg,#26a65b,#137a3e)}.oh .ic-p{background:linear-gradient(150deg,#7c5ce6,#5336c7)}.oh .ic-o{background:linear-gradient(150deg,#ff964a,#e05818)}.oh .ic-b{background:linear-gradient(150deg,#4d8df5,#1f5cd1)}.oh .ic-k{background:linear-gradient(150deg,#ef6f98,#c43568)}.oh .ic-t{background:linear-gradient(150deg,#30b89a,#12826c)}

.oh .lines{left:0;top:0;width:1440px;height:940px;pointer-events:none;overflow:visible}
.oh .lines path{fill:none;stroke:#cfcdc8;stroke-width:1.1}
html[data-shift="night"] .oh .lines path{stroke:rgba(255,255,255,.2)}
.oh .lines .pulse{stroke:#76746f;stroke-width:1.4;stroke-linecap:round;stroke-dasharray:26 600;animation:oh-pulse 5.5s cubic-bezier(.45,0,.3,1) 2.2s infinite both}
html[data-shift="night"] .oh .lines .pulse{stroke:#fff}
.oh .lines .pulse.r{animation-delay:4s}

/* floating cards */
.oh .card{position:absolute;border-radius:22px;background:#fdfdfc;box-shadow:0 1px 0 rgba(255,255,255,.9) inset,0 0 0 1px rgba(0,0,0,.05),0 22px 40px -22px rgba(40,35,25,.26)}
html[data-shift="night"] .oh .card{background:#1b1b1d;box-shadow:0 0 0 1px rgba(255,255,255,.12),0 24px 44px -22px rgba(0,0,0,.65)}
.oh .cardL{left:108px;top:248px;width:206px;height:192px;transform:rotate(-6deg)}
.oh .cardR{left:1128px;top:338px;width:198px;height:186px;transform:rotate(7deg)}
.oh .cardL .wave{position:absolute;left:28px;top:28px;width:34px;height:34px;border-radius:50%;background:#f0efec;display:flex;align-items:center;justify-content:center;gap:2.4px}
html[data-shift="night"] .oh .cardL .wave{background:rgba(255,255,255,.1)}
.oh .wave b{width:2px;border-radius:2px;background:#151515;animation:oh-eq 1.2s ease-in-out infinite}
html[data-shift="night"] .oh .wave b{background:#fff}
.oh .wave b:nth-child(1){height:5px;animation-delay:-.2s}.oh .wave b:nth-child(2){height:11px;animation-delay:-.5s}.oh .wave b:nth-child(3){height:16px;animation-delay:-.1s}.oh .wave b:nth-child(4){height:11px;animation-delay:-.7s}.oh .wave b:nth-child(5){height:5px;animation-delay:-.35s}
.oh .card h4{position:absolute;font-size:17px;line-height:20.5px;font-weight:700;letter-spacing:-.025em;color:#151515}
html[data-shift="night"] .oh .card h4{color:#fff}
.oh .card p{position:absolute;font-size:13px;line-height:17px;color:#7f7e7a;letter-spacing:-.01em}
html[data-shift="night"] .oh .card p{color:rgba(255,255,255,.58)}
.oh .cardL h4{left:28px;top:80px}.oh .cardL p{left:28px;top:128px}
.oh .cardR h4{left:26px;top:78px}.oh .cardR p{left:26px;top:128px}
.oh .stack{position:absolute;left:26px;top:24px;display:flex}
.oh .stack span{width:30px;height:30px;border-radius:50%;background:#fff;padding:5px;box-shadow:0 0 0 2px #fdfdfc;margin-right:-8px;display:grid;place-items:center}
html[data-shift="night"] .oh .stack span{box-shadow:0 0 0 2px #1b1b1d}
.oh .stack span img{width:100%;height:100%;object-fit:contain}
.oh .stack span.plus{background:#141414;color:#fff;font-size:13px;font-weight:700;padding:0}
html[data-shift="night"] .oh .stack span.plus{background:#fff;color:#121212}

/* badge */
.oh .badge{left:1265px;top:145px;width:90px;height:90px}
.oh .badge .orb-spin{width:90px;height:90px;animation:oh-spin 22s linear infinite}
.oh .badge text{font-family:"Plus Jakarta Sans",sans-serif;font-size:8.4px;font-weight:700;letter-spacing:.2em;fill:#232323}
html[data-shift="night"] .oh .badge text{fill:rgba(255,255,255,.82)}
.oh .badge .star{position:absolute;left:30.5px;top:30.5px;width:29px;height:29px}
.oh .badge .star path,.oh .br-star path{fill:#141414}
html[data-shift="night"] .oh .badge .star path,html[data-shift="night"] .oh .br-star path{fill:#fff}

/* corners */
.oh .tl-line{left:84px;top:698px;width:29px;height:2px;background:#d9d7d2;border-radius:1px}
.oh .trusted{left:84px;top:714px;font-size:14.5px;line-height:19px;color:#7f7e7a;letter-spacing:-.01em}
html[data-shift="night"] .oh .trusted,html[data-shift="night"] .oh .calm{color:rgba(255,255,255,.58)}
.oh .avs{left:84px;top:768px;display:flex}
.oh .avs span{width:34px;height:34px;border-radius:50%;background:#fff;padding:6px;box-shadow:0 0 0 2px #fbfaf7;margin-right:-6px;display:grid;place-items:center}
html[data-shift="night"] .oh .avs span{box-shadow:0 0 0 2px #121212}
.oh .avs span img{width:100%;height:100%;object-fit:contain}
.oh .br-star{left:1271px;top:736px;width:22px;height:24px}
.oh .br-line{left:1224px;top:780px;width:28px;height:2px;background:#d9d7d2;border-radius:1px}
.oh .calm{left:1270px;top:776px;font-size:15.5px;line-height:19px;color:#7f7e7a;letter-spacing:-.01em}

/* motion */
@keyframes oh-rise{from{opacity:0;translate:0 18px;filter:blur(10px)}to{opacity:1;translate:0 0;filter:blur(0)}}
@keyframes oh-head{from{opacity:0;transform:translateY(50px) scale(.97);filter:blur(10px)}to{opacity:1;transform:none;filter:none}}
@keyframes oh-popL{from{opacity:0;transform:rotate(-14deg) translate(-24px,16px) scale(.88)}to{opacity:1;transform:rotate(-6deg)}}
@keyframes oh-popR{from{opacity:0;transform:rotate(14deg) translate(24px,16px) scale(.88)}to{opacity:1;transform:rotate(7deg)}}
@keyframes oh-floatA{0%,100%{translate:0 0;rotate:0deg}50%{translate:0 -8px;rotate:-1deg}}
@keyframes oh-floatB{0%,100%{translate:0 0;rotate:0deg}50%{translate:0 -7px;rotate:1.2deg}}
@keyframes oh-draw{from{stroke-dashoffset:var(--len)}to{stroke-dashoffset:0}}
@keyframes oh-pulse{0%{stroke-dashoffset:26;opacity:0}8%{opacity:1}55%{opacity:1}70%,100%{stroke-dashoffset:-330;opacity:0}}
@keyframes oh-spin{to{transform:rotate(360deg)}}
@keyframes oh-twinkle{0%,100%{transform:scale(1) rotate(0)}50%{transform:scale(.8) rotate(45deg)}}
@keyframes oh-eq{0%,100%{transform:scaleY(1)}50%{transform:scaleY(.45)}}
@keyframes oh-ringin{from{transform:translateY(48px) scale(.76)}to{transform:none}}
@keyframes oh-facein{from{opacity:0}to{opacity:1}}

.oh .h1 .l1{animation:oh-rise .9s cubic-bezier(.2,.8,.2,1) .12s both}
.oh .h1 .l2{animation:oh-rise .9s cubic-bezier(.2,.8,.2,1) .26s both}
.oh .sub{animation:oh-rise .8s cubic-bezier(.2,.8,.2,1) .4s both}
.oh .go{animation:oh-rise .75s cubic-bezier(.2,.8,.2,1) .52s both}
.oh .watch{animation:oh-rise .75s cubic-bezier(.2,.8,.2,1) .6s both}
.oh .man{animation:oh-head 1.2s cubic-bezier(.2,.8,.2,1) .3s both}
.oh .ringwrap{animation:oh-ringin 1.5s cubic-bezier(.2,.8,.2,1) .45s both}
.oh .st,.oh .path{animation:oh-facein 1s ease .7s both}
.oh .cardL{animation:oh-popL .95s cubic-bezier(.2,1.25,.35,1) .75s both}
.oh .cardR{animation:oh-popR .95s cubic-bezier(.2,1.25,.35,1) .88s both}
.oh .cardL .float{animation:oh-floatA 6s ease-in-out 1.8s infinite}
.oh .cardR .float{animation:oh-floatB 6.8s ease-in-out 2.1s infinite}
.oh .float{position:absolute;inset:0;border-radius:inherit}
.oh .lines .base{stroke-dasharray:var(--len);animation:oh-draw 1.1s cubic-bezier(.5,0,.2,1) 1.1s both}
.oh .badge .star,.oh .br-star{animation:oh-twinkle 4s ease-in-out 1.6s infinite}
.oh .corner{animation:oh-rise .8s cubic-bezier(.2,.8,.2,1) .95s both}

@media (prefers-reduced-motion: reduce){
  .oh *,.oh *::before{animation:none!important}
  .oh .lines .pulse{display:none}
}
`;

type Panel = [number, number, number, number, string, any?];

const ORBIT_PANELS: Panel[] = [
  [-18.1, 33.5, -34.3, 84.2, 'card', ['ic-g', 'Backend', 'FastAPI & Laravel APIs.', 'API']],
  [-4.9, 29.2, 98, 74.5, 'card', ['ic-p', 'AI / RAG', 'PyTorch & Gemini AI.', 'AI']],
  [47.3, 38.9, 43.6, 74.1, 'card', ['ic-o', 'Frontend', 'React 19 & Next.js 14.', 'UI']],
  [-41.5, 29.6, 86.4, 89.7, 'tile', '/projects/kost-hroyani.png'],
  [44.3, 29, 150, 75.6, 'tile', '/projects/basketball-team.png'],
  [-103.8, 24, -30, 92, 'card', ['ic-b', 'Mobile', 'Flutter cross-platform.', 'FL']],
  [112.6, 20.8, -22, 90, 'drk'],
  [-105.2, 21, 90.9, 73, 'tile', '/projects/aura-jkn.png'],
  [-127.3, 16, 72.5, 78, 'glass'],
  [115.5, 25, 118, 70, 'card', ['ic-k', 'DevOps', 'Docker & Vercel CI.', 'OP']],
  [150, 22, -30, 92, 'card', ['ic-t', 'Data', 'Supabase & PostgreSQL.', 'DB']],
  [178, 26, 70, 84, 'tile', '/projects/database-warriors.png'],
  [-150, 22, -25, 100, 'glass'],
  [-175, 18, 145, 50, 'glass'],
];

const BADGE_LOGOS = [
  { name: 'Google', src: '/logos/google.svg', invertOnLight: true },
  { name: 'UGM', src: '/logos/ugm.svg' },
  { name: 'Polindra', src: '/logos/polindra.png' },
  { name: 'BPJS Kesehatan', src: '/logos/bpjs-kesehatan.svg' },
];

const MOBILE_PILLS = [
  { label: 'Backend', sub: 'FastAPI · Laravel' },
  { label: 'AI / RAG', sub: 'PyTorch · Gemini' },
  { label: 'Frontend', sub: 'React 19 · Next.js' },
  { label: 'Mobile', sub: 'Flutter · Dart' },
  { label: 'Cloud', sub: 'Docker · Supabase' },
];

function renderPanelInner(kind: string, extra: any, W: string, H: number) {
  if (kind === 'card') {
    return (
      '<div class="pn glass" style="width:' +
      W +
      'px;height:' +
      H +
      'px"><div class="ct"><i class="' +
      extra[0] +
      '">' +
      extra[3] +
      '</i><b style="top:' +
      (H / 2 - 20) +
      'px">' +
      extra[1] +
      '</b><small style="top:' +
      (H / 2 + 4) +
      'px">' +
      extra[2] +
      '</small></div></div>'
    );
  }
  if (kind === 'tile') {
    return (
      '<div class="pn tile" style="width:' +
      W +
      'px;height:' +
      H +
      'px;background-image:url(' +
      extra +
      ');background-position:center top"></div>'
    );
  }
  return '<div class="pn ' + kind + '" style="width:' + W + 'px;height:' + H + 'px"></div>';
}

export interface OrbitHeroProps {
  titleLine1?: string;
  titleLine2?: string;
  subtitle?: string;
  primaryCta?: string;
  secondaryCta?: string;
  ringSeconds?: number;
  className?: string;
}

export function OrbitHero({
  ringSeconds = 46,
  className,
}: OrbitHeroProps) {
  const { lang, navigate } = usePortfolio();
  const h = TRANSLATIONS[lang].hero;
  const titleLine1 = h.line1;
  const titleLine2 = h.line2;
  const subtitle = h.subtitle;
  const primaryCta = h.primaryCta;
  const secondaryCta = h.secondaryCta;
  const rootRef = useRef<HTMLElement>(null);
  const spinRef = useRef<HTMLDivElement>(null);

  const scrollToWork = () => {
    document.getElementById('jr-work')?.scrollIntoView({ behavior: 'smooth' });
  };

  useLayoutEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      el.style.setProperty('--oh-s', String(entry.contentRect.width / 1440));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useLayoutEffect(() => {
    const rootEl = rootRef.current;
    const spin = spinRef.current;
    if (!rootEl || !spin) return;

    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const R = 339;
    const MAXSTEP = 3.4;
    const SPEED = 360 / ringSeconds;
    spin.innerHTML = '';
    spin.parentNode?.querySelector('.path')?.remove();

    const path = document.createElement('div');
    path.className = 'path';
    path.style.cssText =
      'width:' +
      2 * (R + 3) +
      'px;height:' +
      2 * (R + 3) +
      'px;left:' +
      -(R + 3) +
      'px;top:' +
      -(R + 3) +
      'px;transform:translateY(-52px) rotateX(90deg)';
    spin.parentNode?.insertBefore(path, spin);

    const panels = ORBIT_PANELS.map((p) => {
      const [phi, arc, y, H, k, extra] = p;
      const n = Math.ceil(arc / MAXSTEP);
      const d = arc / n;
      const rad = Math.PI / 180;
      const W = R * arc * rad;
      const slice = W / n;
      const chord = 2 * R * Math.sin((d * rad) / 2) + 1.2;
      const el = document.createElement('div');
      let html = '';
      el.className = 'pnl';
      for (let i = 0; i < n; i++) {
        const a = phi - arc / 2 + d * (i + 0.5);
        html +=
          '<div class="st" style="width:' +
          chord.toFixed(2) +
          'px;height:' +
          H +
          'px;left:' +
          (-chord / 2).toFixed(2) +
          'px;top:' +
          (y - H / 2) +
          'px;transform:rotateY(' +
          a.toFixed(3) +
          'deg) translateZ(' +
          (R * Math.cos((d * rad) / 2)).toFixed(2) +
          'px)"><div style="position:absolute;top:0;left:' +
          (-(i * slice) - (chord - slice) / 2).toFixed(2) +
          'px">' +
          renderPanelInner(k, extra, W.toFixed(1), H) +
          '</div></div>';
      }
      el.innerHTML = html;
      spin.appendChild(el);
      return { el, phi, back: null as boolean | null };
    });

    const place = (a: number) => {
      spin.style.transform = 'rotateY(' + a.toFixed(2) + 'deg)';
      panels.forEach((p) => {
        const b = Math.cos(((p.phi + a) * Math.PI) / 180) < 0.02;
        if (b !== p.back) {
          p.back = b;
          p.el.classList.toggle('bk', b);
        }
      });
    };

    place(0);
    if (reduceMotion) return () => path.remove();

    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      place(((now - t0) / 1000) * SPEED);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      path.remove();
    };
  }, [ringSeconds]);

  return (
    <>
      <style>{CSS}</style>

      {/* Desktop / Tablet: Full 3D Curved Glass Orbit Hero */}
      <section ref={rootRef} className={'oh hidden md:block' + (className ? ' ' + className : '')}>
        <div className="oh-stage">
          <h1 className="abs h1">
            <span className="l1">{titleLine1}</span>
            <span className="l2">{titleLine2}</span>
          </h1>
          <p className="abs sub">{subtitle}</p>

          <button type="button" onClick={scrollToWork} className="abs btn go">
            <span>{primaryCta}</span>
            <ArrowRight />
          </button>
          <button type="button" onClick={() => navigate('prd')} className="abs btn watch">
            <Mail />
            <span>{secondaryCta}</span>
          </button>

          <svg className="abs lines" viewBox="0 0 1440 940" aria-hidden="true">
            <path className="base" style={{ '--len': '240' } as CSSProperties} d="M219 428C219 500 262 572 420 586" />
            <path className="base" style={{ '--len': '230' } as CSSProperties} d="M1216 518C1214 574 1176 616 1016 632" />
            <path className="pulse" d="M219 428C219 500 262 572 420 586" />
            <path className="pulse r" d="M1216 518C1214 574 1176 616 1016 632" />
          </svg>

          <div className="abs scene">
            <div className="world">
              <img className="man" src="/faiz-hero-portrait.png" alt="Faiz Jihad Al Baihaqi" />
              <div className="ringwrap">
                <div className="orb">
                  <div className="spin" ref={spinRef} />
                </div>
              </div>
            </div>
          </div>

          <div className="card cardL">
            <div className="float" style={{ position: 'absolute', inset: 0 }}>
              <span className="wave" aria-hidden="true">
                <b /><b /><b /><b /><b />
              </span>
              <h4>
                {h.cardLeftTitle1}
                <br />
                {h.cardLeftTitle2}
              </h4>
              <p>
                {h.cardLeftDesc1}
                <br />
                {h.cardLeftDesc2}
              </p>
            </div>
          </div>

          <div className="card cardR">
            <div className="float" style={{ position: 'absolute', inset: 0 }}>
              <span className="stack">
                {BADGE_LOGOS.slice(0, 3).map((l) => (
                  <span key={l.name}>
                    <img
                      src={l.src}
                      alt={l.name}
                      className={l.invertOnLight ? 'brightness-0' : ''}
                    />
                  </span>
                ))}
                <span className="plus">+</span>
              </span>
              <h4>
                {h.cardRightTitle1}
                <br />
                {h.cardRightTitle2}
              </h4>
              <p>
                2026 Cohort ·
                <br />
                Polindra, Indonesia.
              </p>
            </div>
          </div>

          <div className="abs badge" aria-hidden="true">
            <svg className="orb-spin" viewBox="0 0 90 90">
              <defs>
                <path
                  id="oh-circ"
                  d="M45 45m-36 0a36 36 0 1 1 72 0a36 36 0 1 1 -72 0"
                />
              </defs>
              <text>
                <textPath href="#oh-circ" startOffset="0" textLength="222">
                  BACKEND • AI • WEB • 2026 —
                </textPath>
              </text>
            </svg>
            <svg className="star" viewBox="-15 -15 30 30">
              <path d="M0-15C1-4 3-1.6 13 0C3 1.6 1 4 0 15C-1 4-3 1.6-13 0C-3-1.6-1-4 0-15Z" />
            </svg>
          </div>

          <span className="abs tl-line corner" />
          <p className="abs trusted corner">
            Built with &amp; trusted by
            <br />
            partners &amp; hackathons.
          </p>
          <div className="abs avs">
            {BADGE_LOGOS.map((l) => (
              <span key={l.name} title={l.name}>
                <img
                  src={l.src}
                  alt={l.name}
                  className={l.invertOnLight ? 'brightness-0' : ''}
                />
              </span>
            ))}
          </div>

          <svg className="abs br-star" viewBox="-11 -12 22 24" aria-hidden="true">
            <path d="M0-12C.8-3.2 2.4-1.2 10 0C2.4 1.2.8 3.2 0 12C-.8 3.2-2.4 1.2-10 0C-2.4-1.2-.8-3.2 0-12Z" />
          </svg>
          <span className="abs br-line corner" />
          <p className="abs calm corner">
            Clean code.
            <br />
            Real impact.
          </p>
        </div>
      </section>

      {/* Mobile (<768px): Crisp Editorial Responsive Hero */}
      <section className="md:hidden pt-24 pb-10 px-5 border-b border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] overflow-hidden">
        <div className="text-center max-w-sm mx-auto">
          <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[var(--muted)] mb-3">
            Google Student Ambassador 2026
          </p>
          <h1
            className="m-0 leading-[0.92] tracking-[-0.04em]"
            style={{ fontFamily: '"Newsreader", Georgia, serif' }}
          >
            <span className="block font-medium text-[clamp(2.8rem,12vw,3.8rem)]">
              {titleLine1}
            </span>
            <span className="block italic font-normal text-[clamp(2.7rem,11.5vw,3.6rem)]">
              {titleLine2}
            </span>
          </h1>
          <p className="mt-4 text-[14px] leading-relaxed text-[var(--muted)]">
            {h.mobileSubtitle}
          </p>

          <div className="mt-6 flex items-center justify-center gap-2.5">
            <button type="button" onClick={scrollToWork} className="jr-btn !rounded-full !px-5">
              <span>{primaryCta}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => navigate('prd')}
              className="jr-btn-ghost !rounded-full !px-4"
            >
              <Mail className="w-4 h-4" />
              <span>{secondaryCta}</span>
            </button>
          </div>
        </div>

        <div className="mt-8 relative flex justify-center">
          <img
            src="/faiz-hero-portrait.png"
            alt="Faiz Jihad Al Baihaqi"
            className="w-[260px] h-[290px] object-contain object-bottom"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[var(--bg)] to-transparent"
          />
        </div>

        {/* Swipeable Orbit Feature Strip on Mobile */}
        <div className="mt-4 flex gap-2.5 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {MOBILE_PILLS.map((pill) => (
            <div
              key={pill.label}
              className="shrink-0 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-2.5"
            >
              <div className="text-[13px] font-bold text-[var(--ink)]">{pill.label}</div>
              <div className="text-[11px] font-mono text-[var(--muted)] mt-0.5">{pill.sub}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default OrbitHero;

