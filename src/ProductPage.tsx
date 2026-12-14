import { useState } from 'react'
import { Link } from 'react-router-dom'
import './App.css'

type FinishId = 'desert' | 'natural' | 'black'

const finishes: { id: FinishId; label: string }[] = [
  { id: 'desert', label: 'Desert titanium' },
  { id: 'natural', label: 'Natural titanium' },
  { id: 'black', label: 'Black titanium' },
]

function ProductPage() {
  const [finish, setFinish] = useState<FinishId>('natural')
  const selectedFinish = finishes.find((option) => option.id === finish)!

  return (
    <main id="top" className="page-shell">
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Apple home">
          Apple
        </a>
        <nav aria-label="Main navigation">
          <a href="#discover">Discover</a>
          <a href="#iphone">iPhone</a>
          <Link to="/blogs">Stories</Link>
          <a href="#experience">The experience</a>
        </nav>
        <a className="header-link" href="#iphone">
          Explore <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">A new point of view</p>
          <h1 id="hero-title">
            Make room
            <br />
            for <span>wonder.</span>
          </h1>
          <p className="hero-description">
            Meet iPhone Pro. A whole new perspective, made to move with you.
          </p>
          <a className="button button-primary" href="#iphone">
            Explore iPhone Pro <span aria-hidden="true">↗</span>
          </a>
          <p className="hero-note">The details make the difference.</p>
        </div>

        <div className="device-stage">
          <div className="light-orb light-orb-one" />
          <div className="light-orb light-orb-two" />
          <div
            className={`device device--${finish}`}
            role="img"
            aria-label={`iPhone Pro, front and back in ${selectedFinish.label}`}
          >
            <div className="device-back" aria-hidden="true">
              <div className="camera-cluster">
                <i />
                <i />
                <i />
                <b />
              </div>
            </div>
            <div className="device-frame">
              <div className="device-screen">
                <div className="screen-glow" />
                <div className="screen-sun" />
                <div className="screen-mountains screen-mountains-back" />
                <div className="screen-mountains screen-mountains-front" />
                <div className="screen-caption">
                  A little more
                  <br />
                  light.
                </div>
                <div className="dynamic-island" />
              </div>
              <div className="side-button side-button-top" />
              <div className="side-button side-button-bottom" />
            </div>
          </div>
          <div className="stage-index">
            <span>01</span>
            <i /> CRAFTED IN TITANIUM
          </div>
        </div>

        <div className="finish-control">
          <fieldset>
            <legend>Choose your finish</legend>
            <div className="finish-options">
              {finishes.map((option) => (
                <button
                  key={option.id}
                  className={`finish-option finish-option--${option.id}`}
                  type="button"
                  aria-label={option.label}
                  aria-pressed={finish === option.id}
                  onClick={() => setFinish(option.id)}
                >
                  <span className="finish-swatch" aria-hidden="true" />
                </button>
              ))}
            </div>
          </fieldset>
          <p className="finish-label" aria-live="polite">
            {selectedFinish.label}
          </p>
        </div>

        <a className="scroll-cue" href="#discover">
          <span>Scroll to discover</span>
          <i aria-hidden="true" />
        </a>
      </section>

      <section className="intro-section" id="discover" aria-labelledby="intro-title">
        <p className="eyebrow">A brighter kind of brilliance</p>
        <h2 id="intro-title">
          Technology should feel like <em>magic.</em>
        </h2>
        <p className="intro-copy">
          Thoughtful design. Powerful ideas. A little more possibility in every day.
        </p>
      </section>

      <section className="story-grid" id="iphone" aria-label="The iPhone Pro experience">
        <article className="story-card story-card-camera">
          <div className="camera-art" aria-hidden="true">
            <div className="camera-ring">
              <div />
            </div>
            <div className="camera-flare" />
          </div>
          <div className="card-copy">
            <p className="eyebrow">A camera for your kind of wonder</p>
            <h3>
              Every moment,
              <br />
              in its best light.
            </h3>
            <a className="text-link" href="#experience">
              See what it can do <span aria-hidden="true">→</span>
            </a>
          </div>
        </article>
        <article className="story-card story-card-world" id="experience">
          <div className="world-art" aria-hidden="true">
            <div className="world-ring world-ring-one" />
            <div className="world-ring world-ring-two" />
            <div className="world-core" />
          </div>
          <div className="card-copy">
            <p className="eyebrow">Made to move through your day</p>
            <h3>
              More connected
              <br />
              to what matters.
            </h3>
            <a className="text-link" href="#top">
              Back to the beginning <span aria-hidden="true">↑</span>
            </a>
          </div>
        </article>
      </section>

      <footer className="site-footer">
        <a className="wordmark" href="#top">
          Apple
        </a>
        <p>Designed for the moments that make you, you.</p>
        <span>© 2026 Apple</span>
      </footer>
    </main>
  )
}

export default ProductPage
