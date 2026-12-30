// All the movement on the page. Everything still works with animations turned off.
{
  const $ = (id) => document.getElementById(id);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hero = $("hero"), top = document.querySelector(".top"), make = $("make");
  const clamp = (n) => Math.min(1, Math.max(0, n)), part = (p, a, b) => clamp((p - a) / (b - a));

  // Things that rise into view
  const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); } }), { threshold: 0.15 });
  const watch = () => document.querySelectorAll(".rise,.item,.word").forEach((el) => {
    if (el.classList.contains("item")) el.style.setProperty("--n", [...el.parentNode.children].indexOf(el) % 3);
    seen.observe(el);
  });
  document.addEventListener("listed", watch); watch();

  const steps = [...document.querySelectorAll("#steps li")]; let step = -1;
  // One tree, four seasons: the leaves open, change colour and fall
  const lf = [...document.querySelectorAll(".lf")], RR = [28, 18, 18, 19, 27, 19, 20, 26, 22, 31, 26, 34, 20, 30, 29, 31, 18, 24, 20, 24, 26, 22, 33, 21, 17, 33, 28, 32, 19, 23, 17, 21, 31, 18, 31, 26, 32, 20, 23, 31, 23, 33, 21, 28, 28, 32, 20, 34, 29, 34, 19, 26, 31, 21, 19, 27, 26, 24, 29, 26, 21, 27, 27, 25, 29, 31, 18, 30, 28, 34, 26, 29, 17, 18, 18, 24, 20, 19, 18, 18, 26, 26, 30, 23, 20, 25, 29, 29, 18, 21, 22, 20, 21, 17, 20, 18, 27, 29, 34, 18, 29, 26, 27, 21, 19, 28, 31, 28, 18, 30, 25, 28, 30, 18, 28, 25, 34, 31, 21, 19, 32, 25, 25, 22, 32, 34, 22, 21, 23, 28, 29, 30, 33, 22, 26, 21, 32, 20, 21, 30, 23, 33, 32, 24, 27, 31, 33, 25, 28, 28], C = [['#ffb3cd', '#ff94b8', '#ffd3e0'], ['#3f9b4f', '#56b356', '#2f8046'], ['#ff8a1f', '#e8541c', '#ffc02e']], hx = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), mx = (a, b, t) => { const x = hx(a), y = hx(b); return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * t))})`; };
  const four = (a, s, u, w) => (u < 1 && s < 1 ? mx(a[0], a[1], s) : w > 0 ? mx(a[2], a[3], w) : u > 0 ? mx(a[1], a[2], u) : a[1]);
  function scene(p) {
    const s = part(p, 0.2, 0.3), u = part(p, 0.44, 0.55), w = part(p, 0.72, 0.84);
    lf.forEach((c, i) => { const k = i / lf.length, o = Math.min(1, part(p, 0.01, 0.1) * 1.6 + 0.15), f = part(p, 0.58 + k * 0.17, 0.7 + k * 0.17), g = 0.62 + s * 0.38 - u * 0.12, d = +c.dataset.c; c.setAttribute("r", RR[i] * g * o * (1 - f * 0.55)); c.setAttribute("fill", u > 0 ? mx(C[1][d], C[2][d], u) : mx(C[0][d], C[1][d], s)); c.setAttribute("transform", `translate(${Math.sin(f * 7 + i) * 34 * f} ${f * (506 + (i % 7) * 9 - c.getAttribute("cy"))})`); c.style.opacity = 1 - part(p, 0.84 + k * 0.05, 0.9 + k * 0.05); });
    $("sk").setAttribute("fill", four(["#cfeaf5", "#7fcbee", "#f8dcae", "#aebdca"], s, u, w)); $("hi").setAttribute("fill", four(["#b9dca0", "#7fbf6a", "#dba24a", "#dfe7ec"], s, u, w)); $("gd").setAttribute("fill", four(["#9ccf7c", "#5fa850", "#b87a34", "#cfd9df"], s, u, w));
    $("sc").style.opacity = w; document.querySelectorAll(".sf").forEach((c, i) => c.setAttribute("transform", `translate(${Math.sin(p * 40 + i) * 8} ${((p * 2600 + i * 40) % 640) - 300})`)); $("sun").setAttribute("cy", 150 - s * 60 + u * 90 + w * 60); $("sun").style.opacity = 1 - w * 0.6;
    $("sw").setAttribute("transform", `rotate(${Math.sin(p * 46) * 9 * (1 - w)} 428 256)`); const b = part(p, 0.3, 0.46); $("bd").setAttribute("transform", b < 1 ? `translate(${-60 + b * 280} ${60 + Math.sin(b * 9) * 20 + b * 60})` : `translate(${220 + part(p, 0.62, 0.76) * 460} ${120 - part(p, 0.62, 0.76) * 100})`);
  }
  const AT = [0, 0.27, 0.52, 0.78]; // where each step starts, from 0 to 1
  function play(p) {
    scene(p);
    const n = AT.filter((a) => p >= a).length - 1;
    if (n !== step) { step = n; steps.forEach((s, i) => s.classList.toggle("on", i === n)); make.dataset.step = n; }
  }
  function scrolled() {
    if (!still) hero.style.setProperty("--p", clamp(scrollY / (hero.offsetHeight - innerHeight > 9 ? hero.offsetHeight - innerHeight : innerHeight)).toFixed(3));
    top.classList.toggle("solid", scrollY > hero.offsetHeight - 80);
    const r = make.getBoundingClientRect(); play(clamp(-r.top / (r.height - innerHeight)));
  }
  addEventListener("scroll", scrolled, { passive: true }); addEventListener("resize", scrolled); scrolled();

  // Small things follow the pointer a little
  if (!still) hero.addEventListener("pointermove", (e) => {
    hero.style.setProperty("--mx", (e.clientX / innerWidth - 0.5).toFixed(3));
    hero.style.setProperty("--my", (e.clientY / innerHeight - 0.5).toFixed(3));
  });

  // The product flies to the order
  document.addEventListener("added", ({ detail: img }) => {
    const open = $("open");
    open.classList.remove("bump"); void open.offsetWidth; open.classList.add("bump");
    if (still || !img) return;
    const a = img.getBoundingClientRect(), b = open.getBoundingClientRect(), f = img.cloneNode();
    f.className = "fly"; f.removeAttribute("loading");
    f.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`;
    document.body.append(f);
    const dx = b.left + b.width / 2 - a.left - a.width / 2, dy = b.top + b.height / 2 - a.top - a.height / 2;
    f.animate([{ transform: "none" }, { transform: `translate(${dx * 0.5}px,${dy * 0.5 - 120}px) rotate(180deg) scale(.7)`, offset: 0.5 }, { transform: `translate(${dx}px,${dy}px) rotate(360deg) scale(.1)`, opacity: 0.4 }], { duration: 750, easing: "ease-in-out" }).onfinish = () => f.remove();
  });
}
