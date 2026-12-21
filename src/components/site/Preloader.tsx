import { useEffect, type ReactNode } from "react";

const PRELOADER_CSS = "#st-pre{--ink:#050505;position:fixed;inset:0;z-index:2147483647;overflow:hidden;\n  background:radial-gradient(circle at 50% 42%,#fafafa 0,#e9e9e9 45%,#dcdcdc 100%);\n  display:none;flex-direction:column;align-items:center;justify-content:center;gap:clamp(28px,5vh,44px);\n  font:500 11px/1 system-ui,-apple-system,\"Segoe UI\",sans-serif;color:var(--ink);\n  animation:st-failsafe 0s 4s forwards}\nhtml.st-pre-show #st-pre{display:flex}\n#st-pre .st-stage{position:relative}\n#st-pre .st-guides{position:absolute;left:50%;top:50%;width:250%;height:250%;transform:translate(-50%,-50%);\n  stroke:rgba(0,0,0,.16);stroke-width:1;\n  -webkit-mask:radial-gradient(closest-side,#000 40%,transparent);mask:radial-gradient(closest-side,#000 40%,transparent)}\n#st-pre .st-guides *{vector-effect:non-scaling-stroke;opacity:0;animation:st-in 1.2s ease forwards}\n#st-pre .st-ui{width:clamp(120px,22vmin,200px)}\n#st-pre .st-mark,#st-pre .st-word,#st-pre .st-ui,#st-pre .st-guides{transition:opacity .35s}\n#st-pre.st-out .st-word,#st-pre.st-out .st-ui,#st-pre.st-out .st-guides{opacity:0}\n#st-pre.st-out{pointer-events:none}\n#st-pre svg{display:block;overflow:visible;fill:none}\n#st-pre .st-mark{position:relative;width:clamp(170px,32vmin,290px);height:auto;transition:none;animation:st-rise 1.4s cubic-bezier(.16,1,.3,1) both}\n#st-pre .st-word{width:clamp(190px,40vmin,340px);height:auto;stroke:var(--ink);stroke-width:14;stroke-linejoin:round}\n#st-pre .st-draw{stroke-dasharray:1;stroke-dashoffset:1;animation:st-draw 1.1s cubic-bezier(.65,0,.35,1) forwards}\n#st-pre .st-l{stroke-dasharray:1 2;stroke-dashoffset:1.01;animation:st-draw .55s ease-out calc(.8s + var(--i)*.07s) forwards}\n#st-pre .st-ln{stroke-dasharray:1 2;stroke-dashoffset:1.01;animation:st-draw .9s cubic-bezier(.65,0,.35,1) forwards}\n#st-pre .st-wedge{opacity:0;animation:st-in .7s .9s ease forwards}\n#st-pre .st-fold{transform-origin:72px 297px;transform:scale(0);animation:st-pop .8s .6s cubic-bezier(.2,.8,.2,1) forwards}\n#st-pre .st-tab{opacity:0;animation:st-tab 2.4s 1.4s cubic-bezier(.7,0,.3,1) infinite}\n#st-pre .st-bar{height:1px;background:rgba(0,0,0,.14);overflow:hidden}\n#st-pre .st-bar i{display:block;height:100%;background:var(--ink);transform-origin:left;transform:scaleX(0)}\n#st-pre .st-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}\n@keyframes st-in{to{opacity:1}}\n@keyframes st-rise{from{transform:scale(.9);opacity:0}to{transform:none;opacity:1}}\n@keyframes st-draw{to{stroke-dashoffset:0}}\n@keyframes st-pop{to{transform:scale(1)}}\n@keyframes st-tab{0%{opacity:1;transform:translate(-170px,100px)}22%,72%{opacity:1;transform:none}94%,100%{opacity:1;transform:translate(-170px,100px)}}\n@keyframes st-failsafe{to{visibility:hidden}}\n@media (prefers-reduced-motion:reduce){\n  #st-pre{transition:opacity .4s}\n  #st-pre.st-out{opacity:0}\n  #st-pre *{animation:none!important;stroke-dasharray:none!important;clip-path:none!important;transform:none;opacity:1!important}\n  #st-pre .st-bar i{transform:scaleX(0)}\n}";

const PRELOADER_GATE =
  "(function(){var k='st-preloader-v2';try{if(window.sessionStorage.getItem(k))return;window.sessionStorage.setItem(k,'1');document.documentElement.classList.add('st-pre-show');}catch(e){document.documentElement.classList.add('st-pre-show');}})();";

function runPreloader() {
  if (typeof window === "undefined") return;
  const MIN_MS = 900;
  const MAX_MS = 2800;

  const node = document.getElementById("st-pre") as HTMLDivElement | null;
  if (!node || node.dataset["ran"] === "1") return;

  // Gate runs in a head script so the preloader is visible before app paint.
  // If the gate didn't enable it, this is a refresh/SAME session or SPA route render.
  if (!document.documentElement.classList.contains("st-pre-show")) {
    node.remove();
    return;
  }

  const el = node;
  el.dataset["ran"] = "1";
  el.style.display = "flex";

  const bar = el.querySelector(".st-bar i") as HTMLElement | null;
  const mark = el.querySelector(".st-mark") as SVGGraphicsElement | null;
  const calm =
    !!window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.documentElement;
  const oldOverflow = root.style.overflow;
  const start = performance.now();
  let loaded = document.readyState === "complete";
  let p = 0;
  let done = false;

  root.style.overflow = "hidden";
  const onLoad = () => {
    loaded = true;
  };
  window.addEventListener("load", onLoad);

  function cleanup() {
    root.style.overflow = oldOverflow;
    window.removeEventListener("load", onLoad);
    document.documentElement.classList.remove("st-pre-show");
    if (el?.parentNode) el.remove();
  }

  function portal() {
    if (!mark || typeof mark.getScreenCTM !== "function") {
      cleanup();
      return;
    }
    mark.style.animation = "none";
    const box = mark.getBoundingClientRect();
    const m = mark.getScreenCTM();
    if (!m) {
      cleanup();
      return;
    }
    const pts = (
      [
        [72, 297],
        [870, 297],
        [870, 1185],
      ] as const
    ).map((q) => [m.a * q[0] + m.e, m.d * q[1] + m.f] as [number, number]);
    const p0 = pts[0]!;
    const p1 = pts[1]!;
    const p2 = pts[2]!;
    const side = [
      Math.hypot(p1[0] - p2[0], p1[1] - p2[1]),
      Math.hypot(p2[0] - p0[0], p2[1] - p0[1]),
      Math.hypot(p0[0] - p1[0], p0[1] - p1[1]),
    ] as const;
    const sum = side[0] + side[1] + side[2];
    const cx = (side[0] * p0[0] + side[1] * p1[0] + side[2] * p2[0]) / sum;
    const cy = (side[0] * p0[1] + side[1] * p1[1] + side[2] * p2[1]) / sum;
    const w = window.innerWidth;
    const h = window.innerHeight;
    const inradius = ((p1[0] - p0[0]) * (p2[1] - p1[1])) / sum;
    const max = (Math.hypot(w, h) / Math.max(inradius, 1)) * 1.2;
    const T = 900;
    const t0 = performance.now();

    mark.style.transformOrigin = `${cx - box.left}px ${cy - box.top}px`;
    el.classList.add("st-out");
    window.dispatchEvent(new Event("st:ready"));

    (function fly(now: number) {
      const t = Math.min(1, Math.max(0, (now - t0) / T));
      const e = t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
      const z = Math.pow(max, e);
      const open = Math.min(1, t / 0.25);
      const hole = pts.map(
        (q) => `${cx + (q[0] - cx) * z * open}px ${cy + (q[1] - cy) * z * open}px`,
      );
      el.style.clipPath =
        "polygon(evenodd,0 0,100% 0,100% 100%,0 100%,0 0," +
        [...hole, hole[0]!].join(",") +
        ",0 0)";
      mark.style.transform = `scale(${z})`;
      if (t > 0.55) mark.style.opacity = String(Math.max(0, 1 - (t - 0.55) / 0.25));
      if (t < 1) requestAnimationFrame(fly);
      else cleanup();
    })(t0);
  }

  function finish() {
    if (done) return;
    done = true;
    if (bar) bar.style.transform = "scaleX(1)";
    window.setTimeout(() => {
      if (!calm) return portal();
      el!.classList.add("st-out");
      window.dispatchEvent(new Event("st:ready"));
      window.setTimeout(cleanup, 350);
    }, 120);
  }

  (function tick() {
    if (done) return;
    const t = performance.now() - start;
    // Time-based progress so lazy/offscreen assets never stall the preloader.
    let target = Math.min(1, t / MIN_MS);
    if (loaded) target = 1;
    p += (target - p) * 0.18;
    if (bar) bar.style.transform = `scaleX(${Math.min(1, p)})`;
    if (t >= MIN_MS && (loaded || p > 0.985)) finish();
    else requestAnimationFrame(tick);
  })();

  window.setTimeout(finish, MAX_MS);
}

export function Preloader(): ReactNode {
  useEffect(() => {
    runPreloader();
  }, []);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: PRELOADER_CSS }} />
      <script dangerouslySetInnerHTML={{ __html: PRELOADER_GATE }} />
      <div id="st-pre" role="status" aria-live="polite">
        <span className="st-sr">Loading Swutch Tab</span>
        <div className="st-stage">
          <svg className="st-guides" viewBox="0 0 100 100" aria-hidden="true">
            <line x1="0" y1="30" x2="100" y2="30" />
            <line x1="30" y1="0" x2="30" y2="100" />
            <line x1="0" y1="70" x2="100" y2="70" />
            <line x1="70" y1="0" x2="70" y2="100" />
            <line x1="12" y1="12" x2="88" y2="88" style={{ animationDelay: ".3s" }} />
            <circle cx="50" cy="50" r="28.3" fill="none" style={{ animationDelay: ".5s" }} />
            <circle cx="50" cy="50" r="40" fill="none" style={{ animationDelay: ".7s" }} />
          </svg>
          <svg className="st-mark" viewBox="50 40 1175 1240" aria-hidden="true">
            <defs><clipPath id="st-box"><rect x="58" y="50" width="1156" height="1220" rx="215" /></clipPath></defs>
            <g clipPath="url(#st-box)">
              <g className="st-grid" stroke="#555" strokeWidth="3">
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.450s" }} d="M544 50V1080Q544 1190 469 1275" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.468s" }} d="M585.7 50V1080Q585.7 1190 510.7 1275" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.486s" }} d="M627.4 50V1080Q627.4 1190 552.4 1275" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.504s" }} d="M669.1 50V1080Q669.1 1190 594.1 1275" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.522s" }} d="M710.8 50V1080Q710.8 1190 635.8 1275" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.540s" }} d="M752.5 50V1080Q752.5 1190 677.5 1275" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.558s" }} d="M794.2 50V1080Q794.2 1190 719.2 1275" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.576s" }} d="M835.9 50V1080Q835.9 1190 760.9 1275" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.594s" }} d="M877.6 50V1080Q877.6 1190 802.6 1275" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.612s" }} d="M919.3 50V1080Q919.3 1190 844.3 1275" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.630s" }} d="M961 50V1080Q961 1190 886 1275" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.648s" }} d="M1002.7 50V1080Q1002.7 1190 927.7 1275" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.666s" }} d="M1044.4 50V1080Q1044.4 1190 969.4 1275" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.684s" }} d="M1086.1 50V1080Q1086.1 1190 1011.1 1275" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.702s" }} d="M1127.8 50V1080Q1127.8 1190 1052.8 1275" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.720s" }} d="M1169.5 50V1080Q1169.5 1190 1094.5 1275" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.738s" }} d="M1211.2 50V1080Q1211.2 1190 1136.2 1275" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.756s" }} d="M544 84H1214" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.774s" }} d="M544 126H1214" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.792s" }} d="M544 168H1214" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.810s" }} d="M544 210H1214" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.828s" }} d="M544 252H1214" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.846s" }} d="M544 294H1214" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.864s" }} d="M544 336H1214" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.882s" }} d="M544 378H1214" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.900s" }} d="M544 420H1214" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.918s" }} d="M544 462H1214" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.936s" }} d="M544 504H1214" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.954s" }} d="M544 546H1214" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.972s" }} d="M544 588H1214" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.990s" }} d="M544 630H1214" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "1.008s" }} d="M544 672H1214" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "1.026s" }} d="M544 714H1214" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "1.044s" }} d="M544 756H1214" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "1.062s" }} d="M544 798H1214" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "1.080s" }} d="M544 840H1214" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "1.098s" }} d="M544 882H1214" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "1.116s" }} d="M544 924H1214" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "1.134s" }} d="M544 966H1214" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "1.152s" }} d="M544 1008H1214" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "1.170s" }} d="M544 1050H1214" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "1.188s" }} d="M544 1092H1214" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "1.206s" }} d="M544 1134H1214" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "1.224s" }} d="M544 1176H1214" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "1.242s" }} d="M544 1218H1214" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "1.260s" }} d="M544 1260H1214" />
              </g>
              <g className="st-top" stroke="#111" strokeWidth="3">
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.600s" }} d="M60 300C150 21 360 44 544 64" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.616s" }} d="M60 300.3C150 29.7 360 52 544 72" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.632s" }} d="M60 300.7C150 38.4 360 60 544 80" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.648s" }} d="M60 301C150 47.1 360 68 544 88" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.664s" }} d="M60 301.4C150 55.8 360 76 544 96" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.680s" }} d="M60 301.7C150 64.4 360 84 544 104" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.696s" }} d="M60 302.1C150 73.1 360 92 544 112" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.712s" }} d="M60 302.4C150 81.8 360 100 544 120" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.728s" }} d="M60 302.8C150 90.5 360 108 544 128" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.744s" }} d="M60 303.1C150 99.2 360 116 544 136" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.760s" }} d="M60 303.4C150 107.9 360 124 544 144" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.776s" }} d="M60 303.8C150 116.6 360 132 544 152" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.792s" }} d="M60 304.1C150 125.3 360 140 544 160" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.808s" }} d="M60 304.5C150 134 360 148 544 168" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.824s" }} d="M60 304.8C150 142.7 360 156 544 176" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.840s" }} d="M60 305.2C150 151.3 360 164 544 184" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.856s" }} d="M60 305.5C150 160 360 172 544 192" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.872s" }} d="M60 305.9C150 168.7 360 180 544 200" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.888s" }} d="M60 306.2C150 177.4 360 188 544 208" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.904s" }} d="M60 306.6C150 186.1 360 196 544 216" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.920s" }} d="M60 306.9C150 194.8 360 204 544 224" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.936s" }} d="M60 307.2C150 203.5 360 212 544 232" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.952s" }} d="M60 307.6C150 212.2 360 220 544 240" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.968s" }} d="M60 307.9C150 220.9 360 228 544 248" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "0.984s" }} d="M60 308.3C150 229.6 360 236 544 256" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "1.000s" }} d="M60 308.6C150 238.2 360 244 544 264" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "1.016s" }} d="M60 309C150 246.9 360 252 544 272" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "1.032s" }} d="M60 309.3C150 255.6 360 260 544 280" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "1.048s" }} d="M60 309.7C150 264.3 360 268 544 288" />
                <path className="st-ln" pathLength={1} style={{ animationDelay: "1.064s" }} d="M60 310C150 273 360 276 544 296" />
                <path className="st-wedge" fill="#050505" stroke="none" d="M50 40H300C190 70 170 200 130 295H50Z" />
              </g>
              <g className="st-low">
                <path fill="#e9e9e9" d="M60 292L872 1190L1000 1275H58Z" />
                <g stroke="#111" strokeWidth="2.6">
                  <path className="st-ln" pathLength={1} style={{ animationDelay: "0.550s" }} d="M60 330C200 560 520 880 960 1268" />
                  <path className="st-ln" pathLength={1} style={{ animationDelay: "0.564s" }} d="M60 339C200.1 572.5 516.3 887.5 947.5 1268.1" />
                  <path className="st-ln" pathLength={1} style={{ animationDelay: "0.578s" }} d="M60 350C200.2 585.1 512.5 895.1 934.9 1268.2" />
                  <path className="st-ln" pathLength={1} style={{ animationDelay: "0.592s" }} d="M60 361.9C200.3 597.6 508.8 902.6 922.4 1268.2" />
                  <path className="st-ln" pathLength={1} style={{ animationDelay: "0.606s" }} d="M60 374.4C200.4 610.2 505.1 910.2 909.8 1268.3" />
                  <path className="st-ln" pathLength={1} style={{ animationDelay: "0.620s" }} d="M60 387.4C200.5 622.7 501.4 917.7 897.3 1268.4" />
                  <path className="st-ln" pathLength={1} style={{ animationDelay: "0.634s" }} d="M60 400.8C200.6 635.3 497.6 925.3 884.7 1268.5" />
                  <path className="st-ln" pathLength={1} style={{ animationDelay: "0.648s" }} d="M60 414.6C200.7 647.8 493.9 932.8 872.2 1268.5" />
                  <path className="st-ln" pathLength={1} style={{ animationDelay: "0.662s" }} d="M60 428.6C200.8 660.4 490.2 940.4 859.6 1268.6" />
                  <path className="st-ln" pathLength={1} style={{ animationDelay: "0.676s" }} d="M60 442.9C200.9 672.9 486.5 947.9 847.1 1268.7" />
                  <path className="st-ln" pathLength={1} style={{ animationDelay: "0.690s" }} d="M60 457.5C201 685.5 482.7 955.5 834.5 1268.8" />
                  <path className="st-ln" pathLength={1} style={{ animationDelay: "0.704s" }} d="M60 472.2C201.1 698 479 963 822 1268.9" />
                  <path className="st-ln" pathLength={1} style={{ animationDelay: "0.718s" }} d="M60 487.2C201.2 710.6 475.3 970.6 809.4 1268.9" />
                  <path className="st-ln" pathLength={1} style={{ animationDelay: "0.732s" }} d="M60 502.3C201.3 723.1 471.6 978.1 796.9 1269" />
                  <path className="st-ln" pathLength={1} style={{ animationDelay: "0.746s" }} d="M60 517.7C201.4 735.7 467.8 985.7 784.3 1269.1" />
                  <path className="st-ln" pathLength={1} style={{ animationDelay: "0.760s" }} d="M60 533.2C201.5 748.2 464.1 993.2 771.8 1269.2" />
                  <path className="st-ln" pathLength={1} style={{ animationDelay: "0.774s" }} d="M60 548.8C201.6 760.8 460.4 1000.8 759.2 1269.3" />
                  <path className="st-ln" pathLength={1} style={{ animationDelay: "0.788s" }} d="M60 564.6C201.7 773.3 456.7 1008.3 746.7 1269.3" />
                  <path className="st-ln" pathLength={1} style={{ animationDelay: "0.802s" }} d="M60 580.6C201.8 785.9 452.9 1015.9 734.1 1269.4" />
                  <path className="st-ln" pathLength={1} style={{ animationDelay: "0.816s" }} d="M60 596.6C201.9 798.4 449.2 1023.4 721.6 1269.5" />
                  <path className="st-ln" pathLength={1} style={{ animationDelay: "0.830s" }} d="M60 612.9C202 811 445.5 1031 709 1269.6" />
                  <path className="st-ln" pathLength={1} style={{ animationDelay: "0.844s" }} d="M60 629.2C202.1 823.5 441.8 1038.5 696.5 1269.6" />
                  <path className="st-ln" pathLength={1} style={{ animationDelay: "0.858s" }} d="M60 645.6C202.2 836.1 438 1046.1 683.9 1269.7" />
                  <path className="st-ln" pathLength={1} style={{ animationDelay: "0.872s" }} d="M60 662.2C202.3 848.6 434.3 1053.6 671.4 1269.8" />
                  <path className="st-ln" pathLength={1} style={{ animationDelay: "0.886s" }} d="M60 678.8C202.4 861.2 430.6 1061.2 658.8 1269.9" />
                  <path className="st-ln" pathLength={1} style={{ animationDelay: "0.900s" }} d="M60 695.6C202.5 873.7 426.9 1068.7 646.3 1270" />
                  <path className="st-ln" pathLength={1} style={{ animationDelay: "0.914s" }} d="M60 712.5C202.5 886.3 423.1 1076.3 633.7 1270" />
                  <path className="st-ln" pathLength={1} style={{ animationDelay: "0.928s" }} d="M60 729.4C202.6 898.8 419.4 1083.8 621.2 1270.1" />
                  <path className="st-ln" pathLength={1} style={{ animationDelay: "0.942s" }} d="M60 746.5C202.7 911.4 415.7 1091.4 608.6 1270.2" />
                  <path className="st-ln" pathLength={1} style={{ animationDelay: "0.956s" }} d="M60 763.6C202.8 923.9 412 1098.9 596.1 1270.3" />
                  <path className="st-ln" pathLength={1} style={{ animationDelay: "0.970s" }} d="M60 780.9C202.9 936.5 408.2 1106.5 583.5 1270.4" />
                  <path className="st-ln" pathLength={1} style={{ animationDelay: "0.984s" }} d="M60 798.2C203 949 404.5 1114 571 1270.4" />
                  <path className="st-ln" pathLength={1} style={{ animationDelay: "0.998s" }} d="M60 815.6C203.1 961.6 400.8 1121.6 558.4 1270.5" />
                  <path className="st-ln" pathLength={1} style={{ animationDelay: "1.012s" }} d="M60 833.1C203.2 974.1 397.1 1129.1 545.9 1270.6" />
                  <path className="st-ln" pathLength={1} style={{ animationDelay: "1.026s" }} d="M60 850.7C203.3 986.7 393.3 1136.7 533.3 1270.7" />
                  <path className="st-ln" pathLength={1} style={{ animationDelay: "1.040s" }} d="M60 868.3C203.4 999.2 389.6 1144.2 520.8 1270.7" />
                  <path className="st-ln" pathLength={1} style={{ animationDelay: "1.054s" }} d="M60 886.1C203.5 1011.8 385.9 1151.8 508.2 1270.8" />
                  <path className="st-ln" pathLength={1} style={{ animationDelay: "1.068s" }} d="M60 903.9C203.6 1024.3 382.2 1159.3 495.7 1270.9" />
                  <path className="st-ln" pathLength={1} style={{ animationDelay: "1.082s" }} d="M60 921.7C203.7 1036.9 378.4 1166.9 483.1 1271" />
                  <path className="st-ln" pathLength={1} style={{ animationDelay: "1.096s" }} d="M60 939.7C203.8 1049.4 374.7 1174.4 470.6 1271.1" />
                  <path className="st-ln" pathLength={1} style={{ animationDelay: "1.110s" }} d="M60 957.7C203.9 1062 371 1182 458 1271.1" />
                  <path className="st-ln" pathLength={1} style={{ animationDelay: "1.124s" }} d="M60 975.8C204 1074.5 367.3 1189.5 445.5 1271.2" />
                  <path className="st-ln" pathLength={1} style={{ animationDelay: "1.138s" }} d="M60 993.9C204.1 1087.1 363.5 1197.1 432.9 1271.3" />
                  <path className="st-ln" pathLength={1} style={{ animationDelay: "1.152s" }} d="M60 1012.1C204.2 1099.6 359.8 1204.6 420.4 1271.4" />
                  <path className="st-ln" pathLength={1} style={{ animationDelay: "1.166s" }} d="M60 1030.4C204.3 1112.2 356.1 1212.2 407.8 1271.5" />
                  <path className="st-ln" pathLength={1} style={{ animationDelay: "1.180s" }} d="M60 1048.7C204.4 1124.7 352.4 1219.7 395.3 1271.5" />
                  <path className="st-ln" pathLength={1} style={{ animationDelay: "1.194s" }} d="M60 1067.1C204.5 1137.3 348.6 1227.3 382.7 1271.6" />
                  <path className="st-ln" pathLength={1} style={{ animationDelay: "1.208s" }} d="M60 1085.6C204.6 1149.8 344.9 1234.8 370.2 1271.7" />
                  <path className="st-ln" pathLength={1} style={{ animationDelay: "1.222s" }} d="M60 1104.1C204.7 1162.4 341.2 1242.4 357.6 1271.8" />
                  <path className="st-ln" pathLength={1} style={{ animationDelay: "1.236s" }} d="M60 1122.7C204.8 1174.9 337.5 1249.9 345.1 1271.8" />
                  <path className="st-ln" pathLength={1} style={{ animationDelay: "1.250s" }} d="M60 1141.3C204.9 1187.5 333.7 1257.5 332.5 1271.9" />
                  <path className="st-ln" pathLength={1} style={{ animationDelay: "1.264s" }} d="M60 1160C205 1200 330 1265 320 1272" />
                </g>
              </g>
            </g>
            <clipPath id="st-win"><path d="M72 297H810Q870 297 870 357V1185Z" /></clipPath>
            <path fill="#e9e9e9" d="M72 297H810Q870 297 870 357V1185Z" />
            <path className="st-fold" fill="#050505" d="M60 290L72 297L870 1185L890 1204Q935 1262 1010 1270L880 1268C780 1215 640 1085 520 955C350 765 170 570 60 395Z" />
            <g clipPath="url(#st-win)"><g className="st-tab">
              <path fill="#050505" d="M300 580H470Q514 582 514 630V830L300 640Z" />
              <path stroke="#555" strokeWidth="3" d="M380 655H505M395 675H505M410 695H505M430 715H505M450 735H505M470 755H505M490 775H505" />
            </g></g>
            <path className="st-draw" pathLength={1} stroke="#050505" strokeWidth="15" d="M62 290H810Q870 290 870 350V1195" />
            <rect className="st-draw" pathLength={1} stroke="#050505" strokeWidth="17" x="58" y="50" width="1156" height="1220" rx="215" />
          </svg>
        </div>

        <svg className="st-word" viewBox="-8 -8 1102 116" aria-hidden="true">
          <g transform="translate(0 0)"><path className="st-l" style={{ ["--i" as string]: 0 }} pathLength={1} d="M76 8H18Q6 8 6 20V38Q6 50 18 50H62Q74 50 74 62V80Q74 92 62 92H4" /></g>
          <g transform="translate(100 0)"><path className="st-l" style={{ ["--i" as string]: 1 }} pathLength={1} d="M6 0L32 92L60 14L88 92L114 0" /></g>
          <g transform="translate(242 0)"><path className="st-l" style={{ ["--i" as string]: 2 }} pathLength={1} d="M7 0V72Q7 92 27 92H53Q73 92 73 72V0" /></g>
          <g transform="translate(344 0)"><path className="st-l" style={{ ["--i" as string]: 3 }} pathLength={1} d="M0 8H76M38 8V100" /></g>
          <g transform="translate(442 0)"><path className="st-l" style={{ ["--i" as string]: 4 }} pathLength={1} d="M78 8H28Q8 8 8 28V72Q8 92 28 92H78" /></g>
          <g transform="translate(542 0)"><path className="st-l" style={{ ["--i" as string]: 5 }} pathLength={1} d="M8 0V100M72 0V100M8 50H72" /></g>
          <g transform="translate(694 0)"><path className="st-l" style={{ ["--i" as string]: 6 }} pathLength={1} d="M0 8H76M38 8V100" /></g>
          <g transform="translate(792 0)"><path className="st-l" style={{ ["--i" as string]: 7 }} pathLength={1} d="M6 100L46 6L86 100M24 66H68" /></g>
          <g transform="translate(906 0)"><path className="st-l" style={{ ["--i" as string]: 8 }} pathLength={1} d="M8 8H52Q70 8 70 28Q70 50 52 50H8M52 50Q74 50 74 71Q74 92 52 92H8V8" /></g>
          <g transform="translate(1008 0)"><path className="st-l" style={{ ["--i" as string]: 9 }} pathLength={1} d="M76 8H18Q6 8 6 20V38Q6 50 18 50H62Q74 50 74 62V80Q74 92 62 92H4" /></g>
        </svg>

        <div className="st-ui" aria-hidden="true">
          <div className="st-bar"><i /></div>
        </div>
      </div>
      <noscript>
        <style dangerouslySetInnerHTML={{ __html: "#st-pre{display:none !important}" }} />
      </noscript>
    </>
  );
}
