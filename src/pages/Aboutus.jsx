import { useEffect, useRef, useState } from "react";
const base = import.meta.env.BASE_URL
const TIGER = "/assets/videos/cheetah1.mp4";
const SNOW = "/assets/videos/cheetah2.mp4";
import logoIcon from '../assets/gerbo-atlas-icon.png'
const START_MS = 3000; // title sits whole, video paused, then video plays + word splits
const SNOW_AT = START_MS + 9000; // crossfade to the snow scene
const LOOP_AT = SNOW_AT + 8000; // restart the sequence

const JEWELS = [
  ["Mobile Apps", "Mobile Apps."],
  ["Websites", "Ecommerce sites, Streaming platforms."],
  ["AI Models", "AI Models."],
];

function useInView(threshold = 0.5) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), {
      threshold,
    });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, on];
}

export default function Matrix() {
  const [ref, on] = useInView(0.5);
  const [ph, setPh] = useState(0); // 0 intro, 1 split + playing, 2 snow scene
  const [cycle, setCycle] = useState(0);
  const tiger = useRef(null);

  useEffect(() => {
    const v = tiger.current;
    setPh(0);
    if (v) {
      v.pause();
      try {
        v.currentTime = 0;
      } catch (e) {}
    }
    if (!on) return;
    const t1 = setTimeout(() => {
      setPh(1);
      if (v) v.play().catch(() => {});
    }, START_MS);
    const t2 = setTimeout(() => setPh(2), SNOW_AT);
    const t3 = setTimeout(() => setCycle((c) => c + 1), LOOP_AT);
    return () => [t1, t2, t3].forEach(clearTimeout);
  }, [on, cycle]);

  return (
    <section ref={ref} className="mx" data-p={ph}>
      <style>{css}</style>
<video ref={tiger} className="mx-bg" muted loop playsInline preload="auto" poster={`${base}videos/hero-poster.jpg`} aria-hidden="true">
          <source src={`${base}videos/hero.webm`} type="video/webm" />
          <source src={`${base}videos/hero-video.mp4`} type="video/mp4" />
        </video>
     
     
      {/* The title: whole for 3s, then splits apart */}
      <h1 className="mx-word" aria-label="Gerboatlas">
        <span className="half l" aria-hidden="true">
          {"GERBO".split("").map((c, i) => (
            <b key={i} style={{ "--i": i }}>
              {c}
            </b>
          ))}
        </span>
        <span className="half r" aria-hidden="true">
          {"ATLAS".split("").map((c, i) => (
            <b key={i} style={{ "--i": i + 5 }}>
              {c}
            </b>
          ))}
        </span>
      </h1>

      {/* Scene 1 copy */}
      <div className="mx-copy">
        <h3>COMPLETELY DIGITAL.</h3>
        <p>
          A digital technology company building softwares and Models that connects businesses, buyers and sellers.
        </p>
      </div>

      

      <button className="mx-explore" aria-label="Explore">
        <img src={logoIcon} width={55} alt="" className="logo-icon" />
      </button>

      {/* Scene 2 */}
      <div className="mx-s2">
        <h2>DIGITAL TECHNOLOGY</h2>
        
      </div>

     
    </section>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Italiana&family=Jost:wght@300;400;500&display=swap');
.mx{--ink:#e74200;position:relative;height:100vh;min-height:620px;overflow:hidden;background:linear-gradient(160deg, #fc6006 0%, #db650a 55%, #ff5e01 100%);color:var(--ink);font-family:Jost,Arial,sans-serif}
.mx::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(0,0,0,0.1) 30%, rgba(0,0,0,0.75) 100%);
}
.mx *{box-sizing:border-box}
.mx-bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.mx-snow{opacity:0;transition:opacity 1.4s ease}
.mx[data-p="2"] .mx-snow{opacity:1}

.mx-r{display:flex;align-items:center;gap:8px}
.mx-r button{background:none;border:0;padding:4px;cursor:pointer;display:grid;place-items:center}
.mx-buy{display:inline-flex!important;gap:8px;background:#fff!important;border-radius:99px;padding:7px 12px!important;font:500 9px Jost,sans-serif;text-transform:uppercase;letter-spacing:.04em;color:var(--ink)}

/* ---- split title ---- */
.mx-word{position:absolute;z-index:2;left:0;right:0;top:50%;margin:0;transform:translateY(-62%);display:flex;justify-content:center;font:400 clamp(70px,12vw,250px)/1 Italiana,serif;letter-spacing:.01em;white-space:nowrap;pointer-events:none;transition:opacity 1.2s ease}
.half{display:flex;transition:transform 2.6s cubic-bezier(.65,0,.2,1)}
.half b{font-weight:400;opacity:0;transform:translateY(40px);transition:opacity 1s ease,transform 1.2s cubic-bezier(.22,1,.36,1);transition-delay:calc(var(--i)*.1s);
  background:linear-gradient(180deg,#ffffff 10%,#ffffff 90%);-webkit-background-clip:text;background-clip:text;color:transparent}
.mx-word b:nth-child(5),.half.r b:nth-child(1){background-image:linear-gradient(180deg,#ffffff 5%,#ffffff 50%,#ffffff 95%)}
.half.r b:nth-child(2){background-image:linear-gradient(180deg,#ffffff,#ffffff)}
.half.r b:nth-child(5){background-image:linear-gradient(180deg,#ffffff,#ffffff)}
.mx:not([data-p="0"]) .half b,.mx[data-p="0"] .half b{opacity:1;transform:none}
.mx[data-p="0"] .half b{opacity:1;transform:none}
.mx[data-p="1"] .half.l{transform:translateX(-24vw) scale(1.08)}
.mx[data-p="1"] .half.r{transform:translateX(24vw) scale(1.08)}
.mx[data-p="2"] .mx-word{opacity:0}
.mx[data-p="2"] .half.l{transform:translateX(-40vw)}
.mx[data-p="2"] .half.r{transform:translateX(40vw)}

/* ---- scene 1 copy ---- */
.mx-copy{position:absolute;z-index:3;left:3.5vw;bottom:8vh;display:flex;gap:2.4vw;align-items:flex-start;opacity:0;transform:translateY(20px);transition:opacity 1s .4s,transform 1.2s .4s cubic-bezier(.22,1,.36,1)}
.mx-copy h3{margin:0;width:8vw;min-width:96px;font:400 clamp(16px,1.7vw,24px)/1.1 Italiana,serif}
.mx-copy p{margin:0;width:21vw;min-width:130px;font-size:16px;line-height:1.5;color:#ffffff}
.mx[data-p="1"] .mx-copy{opacity:1;transform:none}
.mx[data-p="1"]:not(:hover) .mx-copy{opacity:1}

.mx-cards{position:absolute;z-index:3;right:6.5vw;top:46vh;display:flex;gap:10px;align-items:flex-start;opacity:0;transform:translateX(30px);transition:opacity 1s .7s,transform 1.2s .7s cubic-bezier(.22,1,.36,1)}
.mx-cards img{width:clamp(66px,6.6vw,96px);aspect-ratio:.82;object-fit:cover;border-radius:18px;background:#cdb}
.mx-cards img+img{margin-top:2.6vh}
.mx[data-p="1"] .mx-cards{opacity:1;transform:none}

.mx-explore{position:absolute;z-index:4;left:50%;bottom:6vh;transform:translateX(-50%);width:68px;height:68px;border-radius:50%;border:0;background:#fff;color:var(--ink);font:500 8px Jost,sans-serif;text-transform:uppercase;letter-spacing:.05em;cursor:pointer;transition:opacity .8s}
.mx-explore::after{content:"";position:absolute;inset:-9px;border-radius:50%;border:1px solid rgba(255,255,255,.7);animation:mxp 2.4s ease-out infinite}
@keyframes mxp{from{transform:scale(.85);opacity:1}to{transform:scale(1.25);opacity:0}}
.mx[data-p="2"] .mx-explore{opacity:0;pointer-events:none}

.mx-circ{position:absolute;z-index:4;right:2.8vw;bottom:5vh;display:flex;gap:8px}
.mx-circ button{width:34px;height:34px;border-radius:50%;border:0;background:#fff;padding:0;overflow:hidden;display:grid;place-items:center;cursor:pointer}
.mx-circ img{width:70%;height:70%;object-fit:contain}

/* ---- scene 2 ---- */
.mx-s2{position:absolute;inset:0;z-index:3; bottom:50px;pointer-events:none}
.mx-s2 h2{position:absolute;left:35%;right:0;top:50vh;margin:0;text-align:center;text-transform:uppercase;font:400 clamp(26px,3.3vw,50px)/1 Italiana,serif;letter-spacing:.03em;opacity:0;transform:translateY(14px);transition:opacity 1s .6s,transform 1.2s .6s cubic-bezier(.22,1,.36,1)}
.mx-jewels{position:absolute;left:32vw;bottom:10px;display:flex;gap:10px}
.mx-jewels article{position:relative;width:clamp(92px,9.4vw,136px);padding:10px 10px 14px;border-radius:18px;background:#fff;pointer-events:auto;
  -webkit-mask:radial-gradient(circle 14px at calc(100% - 20px) 20px,transparent 97%,#000);mask:radial-gradient(circle 14px at calc(100% - 20px) 20px,transparent 97%,#000);
  transform:translateY(120%);transition:transform 1.2s cubic-bezier(.22,1,.36,1);transition-delay:calc(var(--i)*.12s + .9s)}
.mx-jewels img{width:100%;aspect-ratio:1.5;object-fit:contain;margin-top:12px}
.mx-jewels i{position:absolute;top:8px;right:10px;font:300 13px Jost,sans-serif;font-style:normal;color:var(--ink)}
.mx-jewels h4{margin:8px 0 4px;font:400 14px/1 Italiana,serif}
.mx-jewels p{margin:0;font-size:6.5px;line-height:1.45;color:#40545e}
.mx[data-p="2"] .mx-s2 h2{opacity:1;transform:none}
.mx[data-p="2"] .mx-jewels article{transform:translateY(34%)}
.mx[data-p="2"] .mx-copy,.mx[data-p="2"] .mx-cards{opacity:0}

.mx button:focus-visible{outline:2px solid var(--ink);outline-offset:3px}
@media (max-width:820px){
  .mx-copy{display:none}
  .mx-cards{right:4vw;top:58vh}
  .mx[data-p="1"] .half.l{transform:translateX(-30vw)}.mx[data-p="1"] .half.r{transform:translateX(30vw)}
  .mx-jewels{left:4vw}
  .mx-s2 h2{position:absolute;left:25%;right:0;top:50vh;margin:0;text-align:center;text-transform:uppercase;font:400 clamp(26px,3.3vw,50px)/1 Italiana,serif;letter-spacing:.03em;opacity:0;transform:translateY(14px);transition:opacity 1s .6s,transform 1.2s .6s cubic-bezier(.22,1,.36,1)}
}
@media (prefers-reduced-motion:reduce){.mx *,.mx *::after{transition:none!important;animation:none!important}}
`;
