import { Link } from 'react-router-dom'
import './BlogPage.css'

const stories = [
  {
    category: 'Design',
    title: 'The quiet power of a clear idea.',
    summary: 'The best tools make room for the things people want to create.',
    artwork: 'orbit',
  },
  {
    category: 'Photography',
    title: 'Learning to see in a new light.',
    summary: 'A small shift in perspective can turn an everyday detail into a story.',
    artwork: 'form',
  },
  {
    category: 'Ideas',
    title: 'The beauty of the in-between.',
    summary: 'Sometimes a passing moment is where a bigger idea begins.',
    artwork: 'light',
  },
]

function BlogsPage() {
  return (
    <main className="page-shell blog-page">
      <header className="site-header">
        <Link className="wordmark" to="/home" aria-label="Apple home">
          Apple
        </Link>
        <nav aria-label="Main navigation">
          <Link to="/blogs" aria-current="page">
            Stories
          </Link>
          <Link to="/home">iPhone</Link>
        </nav>
        <Link className="header-link" to="/home">
          Explore <span aria-hidden="true">↗</span>
        </Link>
      </header>

      <section className="blog-hero" aria-labelledby="blog-title">
        <div className="blog-hero-copy">
          <p className="eyebrow">The Apple journal</p>
          <h1 id="blog-title">
            Stories for a
            <br />
            more curious <em>world.</em>
          </h1>
          <p className="blog-hero-description">
            Ideas, perspectives, and details worth taking a closer look at.
          </p>
          <div className="blog-hero-index">
            <span>01 — 03</span>
            <i aria-hidden="true" />A COLLECTION OF IDEAS
          </div>
        </div>
      </section>

      <section className="blog-content" aria-labelledby="latest-stories-title">
        <div className="blog-section-heading">
          <div>
            <p className="eyebrow">Notes on creativity and technology</p>
            <h2 id="latest-stories-title">Latest stories</h2>
          </div>
          <span>03 ARTICLES</span>
        </div>

        <div className="blog-grid">
          {stories.map((story, index) => (
            <article className="blog-card" key={story.title}>
              <div className={`blog-art blog-art--${story.artwork}`} aria-hidden="true">
                <span className="blog-art-index">0{index + 1}</span>
                <span className="blog-art-object" />
                <span className="blog-art-orbit" />
              </div>
              <div className="blog-card-copy">
                <p className="blog-category">{story.category}</p>
                <h3>{story.title}</h3>
                <p className="blog-summary">{story.summary}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="site-footer">
        <Link className="wordmark" to="/home">
          Apple
        </Link>
        <p>A collection of ideas for curious minds.</p>
        <Link className="blog-footer-link" to="/home">
          Explore iPhone <span aria-hidden="true">↗</span>
        </Link>
      </footer>
    </main>
  )
}

export default BlogsPage
