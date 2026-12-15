import { useEffect, useState, type CSSProperties } from 'react'
import { nextRipeness } from './ripeness'

type CSSVars = CSSProperties & Record<`--${string}`, string | number>

const mangoImage = 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=1800&q=90'
const stages = [
  { name: 'Just picked', note: 'Green · crisp · bright', color: '#9dba58' },
  { name: 'Sun-kissed', note: 'Golden · yielding · lush', color: '#edaa32' },
  { name: 'At its peak', note: 'Velvet · honeyed · fragrant', color: '#e97935' },
]

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true" style={{ display: 'inline-block', transform: diagonal ? 'rotate(-45deg)' : undefined }}>↗</span>
}

function App() {
  const [ripeness, setRipeness] = useState(2)
  const [spotlight, setSpotlight] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [width, setWidth] = useState(() => window.innerWidth)
  const isMobile = width < 760
  const current = stages[ripeness]

  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const page: CSSVars = {
    minHeight: '100vh', overflow: 'hidden', background: '#f2eddf', color: '#f7f2e7',
    fontFamily: 'Arial, Helvetica, sans-serif', '--mango': current.color,
  }
  const button: CSSProperties = {
    border: '1px solid rgba(255,255,255,.48)', borderRadius: 99, color: 'inherit', background: 'transparent',
    padding: '12px 18px', font: 'inherit', letterSpacing: '.08em', textTransform: 'uppercase', fontSize: 10,
    cursor: 'pointer', transition: 'background .25s ease, color .25s ease, transform .25s ease',
  }
  const navLink: CSSProperties = { color: 'inherit', textDecoration: 'none', fontSize: 10, letterSpacing: '.15em', textTransform: 'uppercase' }

  return (
    <main style={page}>
      <section id="home" style={{ position: 'relative', minHeight: isMobile ? '780px' : 'min(900px, 100svh)', background: '#22271c', isolation: 'isolate' }}>
        <div aria-hidden="true" style={{ position: 'absolute', inset: 0, zIndex: -2, backgroundImage: `linear-gradient(90deg,rgba(14,19,14,.86) 0%,rgba(14,19,14,.48) 45%,rgba(14,19,14,.06) 100%),linear-gradient(0deg,rgba(14,19,14,.5),transparent 38%),url(${mangoImage})`, backgroundSize: 'cover', backgroundPosition: 'center 48%', transform: spotlight ? 'scale(1.06)' : 'scale(1.015)', transition: 'filter .7s ease, transform 1.2s ease', filter: `saturate(${0.72 + ripeness * 0.24}) hue-rotate(${(ripeness - 2) * 8}deg) brightness(${spotlight ? 1.15 : 1})` }} />
        <header style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: isMobile ? '24px 22px' : '34px 5.5vw', borderBottom: '1px solid rgba(255,255,255,.2)' }}>
          <a href="#home" aria-label="Mango home" style={{ ...navLink, fontWeight: 700, fontSize: 17, letterSpacing: '.25em' }}>MANGO<span style={{ color: current.color }}>.</span></a>
          {!isMobile && <nav aria-label="Main navigation" style={{ display: 'flex', gap: 38 }}><a style={navLink} href="#origin">The origin</a><a style={navLink} href="#ritual">The ritual</a><a style={navLink} href="#varieties">Varieties</a></nav>}
          <button aria-expanded={menuOpen} aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)} style={{ ...button, padding: '10px 15px' }}>{menuOpen ? 'Close' : isMobile ? 'Menu' : 'Explore'} <span aria-hidden="true">{menuOpen ? '×' : '＋'}</span></button>
          {menuOpen && <nav aria-label="Explore sections" style={{ position: 'absolute', zIndex: 5, right: isMobile ? 22 : '5.5vw', top: 'calc(100% - 1px)', padding: 22, minWidth: 180, background: '#ede6d5', color: '#27271d', display: 'grid', gap: 18, boxShadow: '0 18px 55px #0004' }}>{[['Origin', '#origin'], ['Ritual', '#ritual'], ['Varieties', '#varieties']].map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)} style={{ ...navLink, color: '#27271d' }}>{label} <Arrow /></a>)}</nav>}
        </header>

        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 200px', alignItems: 'end', gap: 30, padding: isMobile ? '90px 24px 0' : 'clamp(110px, 16vh, 190px) 5.5vw 0' }}>
          <div style={{ maxWidth: 780 }}>
            <p style={{ margin: '0 0 26px', color: current.color, fontSize: 10, letterSpacing: '.26em', textTransform: 'uppercase' }}>A field guide to the extraordinary</p>
            <h1 style={{ margin: 0, maxWidth: 850, fontFamily: 'Georgia, serif', fontSize: 'clamp(64px, 11vw, 158px)', lineHeight: '.82', fontWeight: 400, letterSpacing: '-.07em' }}>A little<br /><em style={{ fontWeight: 400, color: current.color }}>more</em> sun.</h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: 22, marginTop: 34 }}>
              <p style={{ maxWidth: 280, margin: 0, color: 'rgba(255,255,255,.76)', fontSize: 13, lineHeight: 1.75 }}>The mango is not just a fruit. It is a season, a place, a moment that stays with you.</p>
              <button onClick={() => document.getElementById('origin')?.scrollIntoView({ behavior: 'smooth' })} aria-label="Discover the mango" style={{ width: 54, height: 54, border: '1px solid rgba(255,255,255,.65)', borderRadius: '50%', background: 'transparent', color: 'white', fontSize: 22, cursor: 'pointer', transition: 'transform .25s ease' }}>↓</button>
            </div>
          </div>
          {!isMobile && <aside style={{ borderLeft: '1px solid rgba(255,255,255,.45)', padding: '4px 0 4px 20px', marginBottom: 12 }}><p style={{ margin: '0 0 8px', fontSize: 9, letterSpacing: '.21em', textTransform: 'uppercase', color: 'rgba(255,255,255,.65)' }}>Current mood</p><p aria-live="polite" style={{ margin: 0, fontFamily: 'Georgia,serif', fontSize: 25, color: current.color }}>{current.name}</p><p style={{ margin: '8px 0 0', fontSize: 10, letterSpacing: '.08em', color: 'rgba(255,255,255,.68)' }}>{current.note}</p></aside>}
        </div>

        <div style={{ position: 'absolute', left: isMobile ? 24 : '5.5vw', right: isMobile ? 24 : '5.5vw', bottom: 28, display: 'flex', alignItems: 'end', justifyContent: 'space-between', gap: 20 }}>
          <div><p style={{ margin: '0 0 13px', fontSize: 9, letterSpacing: '.21em', textTransform: 'uppercase', color: 'rgba(255,255,255,.66)' }}>A fruit, becoming</p><div role="group" aria-label="Choose mango ripeness" style={{ display: 'flex', gap: 8 }}>{stages.map((stage, index) => <button key={stage.name} onClick={() => setRipeness(index)} aria-pressed={ripeness === index} aria-label={stage.name} style={{ width: 38, height: 4, padding: 0, border: 0, background: ripeness === index ? stage.color : 'rgba(255,255,255,.38)', cursor: 'pointer', transition: 'all .3s ease' }} />)}</div></div>
          <button onClick={() => setSpotlight(!spotlight)} aria-pressed={spotlight} style={{ ...button, background: spotlight ? current.color : 'rgba(255,255,255,.08)', borderColor: spotlight ? current.color : 'rgba(255,255,255,.45)' }}><span aria-hidden="true">{spotlight ? '✦' : '◌'}</span> {spotlight ? 'Spotlight on' : 'Find the light'}</button>
        </div>
      </section>

      <section id="origin" style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', color: '#282a20', gap: isMobile ? 36 : 80, padding: isMobile ? '86px 24px' : '145px 10vw 150px', background: '#f2eddf' }}>
        <div><p style={{ margin: '0 0 24px', color: '#9b6736', fontSize: 10, letterSpacing: '.23em', textTransform: 'uppercase' }}>01 — Where it begins</p><h2 style={{ margin: 0, maxWidth: 560, font: '400 clamp(46px, 7vw, 92px)/.98 Georgia,serif', letterSpacing: '-.055em' }}>Born where<br />the light <em>lingers.</em></h2></div>
        <div style={{ alignSelf: 'end', maxWidth: 500 }}><p style={{ margin: '0 0 24px', font: '17px/1.8 Georgia,serif', color: '#59584c' }}>From the orchards of South Asia to sun-warmed groves across the tropics, every mango carries a little geography in its sweetness.</p><a href="#varieties" style={{ ...navLink, color: '#313227', borderBottom: '1px solid #a69d84', paddingBottom: 10 }}>Meet the varieties <Arrow /></a></div>
      </section>

      <section id="ritual" style={{ position: 'relative', minHeight: isMobile ? 600 : 660, display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', background: '#c9d0b2', color: '#272b21', overflow: 'hidden' }}>
        <div style={{ padding: isMobile ? '80px 24px 30px' : '120px 5vw 100px 10vw', zIndex: 1 }}><p style={{ margin: '0 0 26px', color: '#697649', fontSize: 10, letterSpacing: '.23em', textTransform: 'uppercase' }}>02 — The ritual</p><h2 style={{ margin: 0, maxWidth: 490, font: '400 clamp(52px, 7vw, 96px)/.95 Georgia,serif', letterSpacing: '-.06em' }}>Wait for<br />the <em>give.</em></h2><p style={{ maxWidth: 370, margin: '28px 0', color: '#555c47', font: '15px/1.8 Georgia,serif' }}>A ripe mango tells you everything. A soft press. A heady perfume. That first sweet breath when the knife breaks the skin.</p><button onClick={() => setRipeness((value) => nextRipeness(value, stages.length))} style={{ ...button, background: '#293021', borderColor: '#293021', color: '#f4efdf' }}>Feel the ripeness <Arrow /></button><p aria-live="polite" style={{ marginTop: 18, color: '#596046', fontSize: 11 }}>{current.name} · {current.note}</p></div>
        <div aria-label="A ripe mango in the late afternoon sun" role="img" style={{ minHeight: isMobile ? 350 : undefined, backgroundImage: `url(${mangoImage})`, backgroundSize: 'cover', backgroundPosition: 'center', clipPath: isMobile ? undefined : 'ellipse(88% 86% at 88% 50%)', filter: `saturate(${0.7 + ripeness * 0.2})`, transition: 'filter .6s ease' }} />
      </section>

      <section id="varieties" style={{ background: '#22271c', padding: isMobile ? '85px 24px 95px' : '130px 8vw 140px', color: '#f4efdf' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', gap: 20, marginBottom: 52 }}><div><p style={{ margin: '0 0 20px', color: '#dca54b', fontSize: 10, letterSpacing: '.23em', textTransform: 'uppercase' }}>03 — A world in a bite</p><h2 style={{ margin: 0, font: '400 clamp(48px, 7vw, 90px)/.95 Georgia,serif', letterSpacing: '-.06em' }}>Meet your <em>mango.</em></h2></div><span style={{ font: 'italic 15px Georgia,serif', color: '#b9b9a5' }}>Every one, a little different.</span></div>
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', gap: 14 }}>{[
          { title: 'Alphonso', origin: 'Ratnagiri · India', tag: 'The golden one', image: 'photo-1553279768-865429fa0078' },
          { title: 'Ataulfo', origin: 'Chiapas · Mexico', tag: 'The silky one', image: 'photo-1605027990121-3b282af5a1d5' },
          { title: 'Keitt', origin: 'Florida · USA', tag: 'The late bloomer', image: 'photo-1587049352851-8d4e89133924' },
        ].map((fruit, index) => <article key={fruit.title} style={{ position: 'relative', minHeight: isMobile ? 360 : 430, overflow: 'hidden', background: '#34392b' }}><div role="img" aria-label={`${fruit.title} mango`} style={{ position: 'absolute', inset: 0, backgroundImage: `linear-gradient(0deg,rgba(17,20,15,.8),transparent 65%),url(https://images.unsplash.com/${fruit.image}?auto=format&fit=crop&w=900&q=80)`, backgroundSize: 'cover', backgroundPosition: 'center', transition: 'transform .5s ease' }} /><div style={{ position: 'absolute', left: 24, right: 24, bottom: 24 }}><span style={{ fontSize: 9, letterSpacing: '.2em', textTransform: 'uppercase', color: '#e9bd69' }}>0{index + 1} / {fruit.tag}</span><h3 style={{ margin: '10px 0 4px', font: '400 36px Georgia,serif' }}>{fruit.title}</h3><p style={{ margin: 0, color: 'rgba(255,255,255,.73)', fontSize: 11, letterSpacing: '.1em' }}>{fruit.origin}</p></div></article>)}</div>
      </section>

      <footer style={{ padding: isMobile ? '32px 24px' : '38px 5.5vw', background: '#171a14', color: '#d8d4c7', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20 }}><a href="#home" style={{ ...navLink, fontWeight: 700, fontSize: 15, letterSpacing: '.23em' }}>MANGO<span style={{ color: current.color }}>.</span></a><p style={{ margin: 0, font: 'italic 13px Georgia,serif', color: '#aaa997' }}>A little more sun, wherever you are.</p><a href="#home" aria-label="Back to top" style={{ ...navLink, fontSize: 18 }}>↑</a></footer>
    </main>
  )
}

export default App
