import React, { useEffect, useState } from 'react';
import { Link, Navigate, Route, Routes, useLocation } from 'react-router-dom';

const links = [
  ['About', 'about'],
  ['Professional', 'professional'],
  ['Creative', 'creative'],
  ['Now', 'now'],
  ['Contact', 'contact'],
];
const linkedin = 'https://www.linkedin.com/in/justin-lombardi';
const github = 'https://github.com/thejustinlombardi';
const poetry = 'https://lumbopoetry.com';

function SectionJump() {
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.focus({ preventScroll: true });
        el.scrollIntoView({ block: 'start' });
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash]);
  return null;
}

function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const close = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        document.getElementById('menu-toggle')?.focus();
      }
    };
    if (open) window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [open]);
  return (
    <header className="site-header">
      <div className="nav-shell">
        <Link className="wordmark" to="/" onClick={() => { setOpen(false); window.scrollTo(0, 0); }}>
          Justin Lombardi<span className="wordmark-dot">.</span>
        </Link>
        <button id="menu-toggle" className="menu-toggle" aria-controls="site-nav" aria-expanded={open}
          onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'} <span aria-hidden="true" className={open ? 'menu-mark is-open' : 'menu-mark'} />
        </button>
        <nav id="site-nav" className={open ? 'site-nav open' : 'site-nav'} aria-label="Primary navigation">
          {links.map(([label, id]) => (
            <Link key={id} to={'/#' + id} onClick={() => setOpen(false)}>{label}</Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero section-shell" aria-labelledby="intro">
      <div className="hero-copy">
        <p className="eyebrow"><span className="small-line" /> New York City</p>
        <h1 id="intro">A curious mind.<br /> A <em>creative life.</em></h1>
        <p className="hero-lede">Hi, I'm Justin. I'm a privacy professional, writer and lifelong creative exploring the intersection of people, technology and storytelling.</p>
        <div className="hero-actions">
          <Link className="button primary" to="/#professional">Explore my work</Link>
          <Link className="button quiet" to="/#about">Get to know me</Link>
        </div>
      </div>
      <figure className="portrait">
        <img src={process.env.PUBLIC_URL + '/images/justin-lombardi.webp'} width="1365" height="2048" alt="Black-and-white portrait of Justin Lombardi smiling beside a window" />
        <figcaption><span>Justin Lombardi</span><span>Privacy &amp; creativity</span></figcaption>
      </figure>
    </section>
  );
}

function About() {
  return (
    <section className="about section-shell section-space" id="about" tabIndex={-1} aria-labelledby="about-title">
      <div className="section-aside"><p className="eyebrow">About me</p></div>
      <div>
        <h2 id="about-title">I've never been <em>just one thing.</em></h2>
        <div className="about-body">
          <p>I was born in Philadelphia, began my career in music, and moved to Los Angeles to work in television and film. Curiosity took me in another direction: computer science, software engineering and, ultimately, privacy.</p>
          <p>Today, I call New York City home. My work and my creative life are connected by the same interests: understanding people, asking better questions and making something meaningful.</p>
        </div>
        <div className="journey" aria-label="My career journey">
          {['Music & film', 'Software engineering', 'Privacy & technology', 'Writing & creativity'].map((item) => <span key={item}>{item}</span>)}
        </div>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section className="work-section" id="professional" tabIndex={-1} aria-labelledby="work-title">
      <div className="section-shell section-space work-inner">
        <div className="section-heading">
          <p className="eyebrow"><span className="small-line" /> Professional</p>
          <h2 id="work-title">Technology with<br /> people in mind.</h2>
          <p>My background in software engineering informs how I approach privacy: understanding the technology, the people it affects and the practical decisions behind it.</p>
          <a className="text-link" href={linkedin}>Explore my professional background <span aria-hidden="true">↗</span></a>
        </div>
        <div className="practice">
          {[
            ['Privacy & compliance', 'Turning privacy principles into practical, understandable approaches to responsible data use.'],
            ['Technology & governance', 'Bringing together technical curiosity and the questions of trust, risk and accountability.'],
            ['Learning & research', 'Continuing to explore how privacy law, emerging technology and people intersect.'],
          ].map(([title, desc]) => <article className="practice-item" key={title}><h3>{title}</h3><p>{desc}</p></article>)}
          <a className="text-link" href={github}>Explore my software projects on GitHub <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>
  );
}

function Creative() {
  return (
    <section className="creative section-shell section-space" id="creative" tabIndex={-1} aria-labelledby="creative-title">
      <div className="section-heading creative-intro">
        <p className="eyebrow"><span className="small-line" /> Creative</p>
        <h2 id="creative-title">Making things<br /> that <em>mean something.</em></h2>
        <p>Writing, music and storytelling are ways I make sense of the world. This is a small window into the things I create.</p>
      </div>
      <div className="creative-grid">
        <article className="literary-feature">
          <div className="literary-inner">
            <p className="eyebrow">Independent literary brand</p>
            <div>
              <h3>Lumbopoetry</h3>
              <p className="literary-tagline">Words for the unfinished.</p>
            </div>
            <p>My dedicated home for poetry, books and the people who find themselves in the words.</p>
            <a href={poetry} className="button literary-button">Visit Lumbopoetry <span aria-hidden="true">↗</span></a>
          </div>
        </article>
        <div className="creative-list">
          <article>
            <p className="eyebrow">Published poetry</p>
            <h3>Stunted Adolescence</h3>
            <p>A collection of poetry reflecting on growing, becoming and the things we carry with us.</p>
            <a href={poetry} className="text-link">Explore the book <span aria-hidden="true">↗</span></a>
          </article>
          <article>
            <p className="eyebrow">Beyond the page</p>
            <h3>Writing &amp; music</h3>
            <p>Fiction, songwriting and other creative experiments. Always something new taking shape.</p>
          </article>
        </div>
      </div>
    </section>
  );
}

function Now() {
  return (
    <section className="now section-shell section-space" id="now" tabIndex={-1} aria-labelledby="now-title">
      <div className="section-aside"><p className="eyebrow">Now</p></div>
      <div className="now-main">
        <h2 id="now-title">The things I'm <em>making space for.</em></h2>
        <p>Life is a work in progress. Here are the interests and projects I'm giving my time to right now.</p>
        <ul className="now-list">
          <li><h3>Privacy &amp; technology</h3><span>Developing my professional perspective and continuing to learn.</span></li>
          <li><h3>Independent writing</h3><span>Working on poetry and stories, one page at a time.</span></li>
          <li><h3>Lumbopoetry</h3><span>Building a space for readers, writing and connection.</span></li>
        </ul>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact" id="contact" tabIndex={-1} aria-labelledby="contact-title">
      <div className="section-shell section-space contact-inner">
        <div>
          <p className="eyebrow"><span className="small-line" /> Contact</p>
          <h2 id="contact-title">Let's <em>connect.</em></h2>
          <p>I'm always happy to connect about privacy, technology, creative work or a good idea.</p>
        </div>
        <div className="contact-links">
          <a href={linkedin}>Professional inquiries <span>LinkedIn ↗</span></a>
          <a href={poetry}>Writing &amp; creative inquiries <span>Lumbopoetry ↗</span></a>
          <a href={github}>Software &amp; projects <span>GitHub ↗</span></a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="section-shell footer-inner">
        <div><Link className="wordmark" to="/" onClick={() => window.scrollTo(0, 0)}>Justin Lombardi<span className="wordmark-dot">.</span></Link><p>© {new Date().getFullYear()} Justin Lombardi</p></div>
        <details className="privacy-note">
          <summary>Privacy &amp; accessibility</summary>
          <p>This site does not add analytics, advertising trackers, embedded third-party content or a contact form. The hosting provider may keep technical logs. External links take you to sites with their own privacy practices. For accessibility feedback, reach out through <a href={linkedin}>LinkedIn</a>.</p>
        </details>
        <div className="footer-links"><a href={linkedin}>LinkedIn</a><a href={github}>GitHub</a><a href={poetry}>Lumbopoetry</a></div>
      </div>
    </footer>
  );
}

function Portfolio() {
  return (
    <>
      <SectionJump />
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero /><About /><Work /><Creative /><Now /><Contact />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Portfolio />} />
      <Route path="/home" element={<Navigate to="/" replace />} />
      <Route path="/home/about" element={<Navigate to="/#about" replace />} />
      <Route path="/home/projects/*" element={<Navigate to="/#professional" replace />} />
      <Route path="/home/resume" element={<Navigate to="/#professional" replace />} />
      <Route path="/home/contact" element={<Navigate to="/#contact" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
