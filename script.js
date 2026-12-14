// PICTURES: put files with these names beside index.html and they appear on their own
document.querySelectorAll('img[data-file]').forEach(img => {
  const art = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#7b2ff7"/><stop offset="1" stop-color="#1d1b84"/></linearGradient></defs><rect width="400" height="300" fill="url(#g)"/><circle cx="320" cy="60" r="90" fill="#d9c2ff" opacity=".35"/><circle cx="70" cy="260" r="110" fill="#d9c2ff" opacity=".2"/><text x="200" y="162" text-anchor="middle" font-family="sans-serif" font-size="34" font-weight="bold" fill="#fff">${img.dataset.label}</text></svg>`;
  img.src = 'data:image/svg+xml,' + encodeURIComponent(art);
  const real = new Image();
  real.onload = () => img.src = real.src;
  real.src = img.dataset.file;
});

if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const watcher = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('show');
  }), { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => watcher.observe(el));
}

addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  document.getElementById('bar').style.width = (max > 0 ? scrollY / max * 100 : 0) + '%';
}, { passive: true });

let audio;
const keys = document.querySelectorAll('.piano button');
keys.forEach(key => key.addEventListener('click', () => {
  keys.forEach(k => k.classList.remove('on'));
  key.classList.add('on');
  document.getElementById('say').textContent = key.dataset.t;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return;
  audio = audio || new Ctx();
  audio.resume();
  const osc = audio.createOscillator(), gain = audio.createGain(), now = audio.currentTime;
  osc.type = 'triangle';
  osc.frequency.value = key.dataset.f;
  gain.gain.setValueAtTime(0.3, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 1.2);
  osc.connect(gain).connect(audio.destination);
  osc.start(now);
  osc.stop(now + 1.2);
}));
