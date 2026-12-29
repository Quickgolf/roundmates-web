// Bewegung beim Scrollen auf der Startseite. Ohne Cookies, ohne fremde Dienste.
(() => {
  const d = document, id = x => d.getElementById(x)
  if (!d.documentElement.classList.contains('flow')) return
  const held = id('held'), weg = d.querySelector('.weg'), leute = [...d.querySelectorAll('.leute g')].reverse(), worte = [...d.querySelectorAll('.wort')]
  const auftakt = id('auftakt'), frage = id('frage'), schritte = id('schritte'), li = [...schritte.children], gesund = id('gesund'), puls = d.querySelector('.puls path'), zahlen = [...d.querySelectorAll('[data-ziel]')]
  frage.innerHTML = frage.textContent.split(' ').map(w => '<i>' + w + '</i>').join(' ')
  const woerter = [...frage.children], lang = weg.getTotalLength(), klemm = x => Math.min(1, Math.max(0, x))
  const wie = e => { const r = e.getBoundingClientRect(); return klemm(-r.top / (r.height - innerHeight)) }   // 0 am Anfang der Szene, 1 am Ende
  const nur = (l, n) => l.forEach((e, i) => { e.classList.toggle('an', i === n); e.classList.toggle('vorbei', i < n) })
  let wartet = false
  function malen() {
    wartet = false
    const p = wie(held), t = .035 + .965 * klemm(p / .94)
    weg.style.strokeDasharray = 1; weg.style.strokeDashoffset = 1 - t
    leute.forEach((g, i) => { const q = weg.getPointAtLength(Math.max(0, t * lang - i * 42)); g.setAttribute('transform', `translate(${q.x} ${q.y})`); g.classList.toggle('da', i === 0 || p > .56 + i * .08) })
    nur(worte, p < .27 ? 0 : p < .6 ? 1 : 2)
    const a = wie(auftakt) * 1.25; woerter.forEach((w, i) => w.classList.toggle('an', a > i / woerter.length))
    nur(li, Math.min(li.length - 1, Math.floor(wie(schritte) * li.length)))
    const g = klemm(wie(gesund) / .8), s = 1 - (1 - g) ** 2
    puls.style.strokeDashoffset = 1 - g
    zahlen.forEach(z => { const n = +z.dataset.stellen; z.textContent = (z.dataset.ziel * s).toLocaleString('de-DE', { minimumFractionDigits: n, maximumFractionDigits: n }) })
  }
  const bald = () => { if (!wartet) { wartet = true; requestAnimationFrame(malen) } }
  addEventListener('scroll', bald, { passive: true }); addEventListener('resize', bald)
  const io = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) { e.target.classList.add('an'); io.unobserve(e.target) } }), { threshold: .15 })
  d.querySelectorAll('.auf').forEach(e => io.observe(e))
  malen()
})()
