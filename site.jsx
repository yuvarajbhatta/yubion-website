import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';

const links = [['Services', '#services'], ['Our work', '#work'], ['About', '#about'], ['Contact', '#contact']];
const services = [
  ['Custom software', 'Web applications, APIs, and backend systems built around the way your business works.'],
  ['Integrations & automation', 'Connect your tools, reduce repetitive work, and make data easier to move between systems.'],
  ['Technology consulting', 'Get help choosing what to build, improving an existing application, or planning a rollout.'],
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = React.useRef(null);

  function handleEscape(event) {
    if (event.key === 'Escape' && menuOpen) {
      setMenuOpen(false);
      menuButton.current.focus();
    }
  }

  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header onKeyDown={handleEscape}>
      <div className="frame navbar">
        <a className="brand" href="#home" onClick={() => setMenuOpen(false)}>
          <img src="./mark.svg" alt="" width="32" height="36"/> Yubion<span>LLC</span>
        </a>
        <button ref={menuButton} className="menu" aria-expanded={menuOpen} aria-controls="navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Close' : 'Menu'}</button>
        <nav id="navigation" className={menuOpen ? 'open' : ''} aria-label="Main navigation">
          {links.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
        </nav>
      </div>
    </header>
    <main id="main" tabIndex="-1">
      <section id="home" className="hero frame" aria-labelledby="headline">
        <div>
          <p className="eyebrow">Software & technology consulting</p>
          <h1 id="headline">Software built<br className="desktop-break"/> for <em>your business.</em></h1>
          <p className="intro">Yubion builds web applications, connects business systems, and helps teams automate work they do by hand.</p>
          <div className="actions"><a className="primary" href="#services">Explore services</a><a className="secondary" href="#work">See our work</a></div>
        </div>
        <div className="art"><img src="./mark.svg" alt="Yubion’s teal and blue YB circuit monogram" width="650" height="720"/></div>
      </section>
      <section className="frame section" id="services">
        <h2>How we can help</h2>
        <div className="cards">{services.map(([title, body]) => <article key={title}><h3>{title}</h3><p>{body}</p></article>)}</div>
      </section>
      <section className="frame section split" id="work">
        <div><p className="eyebrow">Selected work</p><h2>Mero Pasal</h2></div>
        <div><p>A point of sale platform for retailers in Nepal, with tools for checkout, product catalog management, and inventory.</p><a className="secondary" href="https://meropasal.store">Visit Mero Pasal</a></div>
      </section>
      <section className="frame section split" id="about">
        <h2>About Yubion</h2>
        <p>Yubion LLC is a Texas software and technology consulting business. We help businesses decide what to build and turn those plans into software their teams can use.</p>
      </section>
      <section className="frame section split" id="contact">
        <h2>Let’s talk</h2>
        <div><p>Tell us what you’d like to build or improve.</p><a className="secondary" href="mailto:yubionllc@gmail.com">yubionllc@gmail.com</a></div>
      </section>
    </main>
    <footer className="frame"><span>© {new Date().getFullYear()} Yubion LLC</span><a href="#home">Back to top</a></footer>
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
