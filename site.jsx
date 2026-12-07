import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';

const services = [
  {
    id: 'staffing', name: 'Staffing', title: 'Technical talent for your next hire',
    intro: 'Find people who can step into your team and take ownership of the work.',
    image: 'photo-1581774893192-100d4039eeea', position: 'center 58%',
    description: 'Find engineering, QA, and technical operations talent for contract, contract-to-hire, or direct hire needs.',
    details: 'Role definition, candidate sourcing, and interview coordination',
  },
  {
    id: 'consulting', name: 'Consulting', title: 'A clear plan for your next technology project',
    intro: 'Work through decisions about systems, integrations, and what to build first.',
    image: 'photo-1522071820081-009f0129c71c', position: 'center 43%',
    description: 'Get help planning a modernization, connecting existing systems, or deciding which manual processes to automate.',
    details: 'Technical discovery, architecture, and delivery planning',
  },
  {
    id: 'web', name: 'Web delivery', title: 'Websites and applications, from idea to launch',
    intro: 'Bring a new site or application into production with one team from start to finish.',
    image: 'photo-1498050108023-c5249f4df085', position: 'center 52%',
    description: 'Build a business website, customer portal, or custom web application from scratch, with responsive design and a clear handoff.',
    details: 'Design, development, testing, and production deployment',
  },
];

const contact = 'yubionllc@gmail.com';
const motionQuery = '(prefers-reduced-motion: reduce)';

function Hero() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(() => !window.matchMedia(motionQuery).matches);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(() => !document.hidden);
  const slide = services[active];

  useEffect(() => {
    const preference = window.matchMedia(motionQuery);
    const updateMotion = event => setPlaying(!event.matches);
    const updateVisibility = () => setVisible(!document.hidden);
    preference.addEventListener('change', updateMotion);
    document.addEventListener('visibilitychange', updateVisibility);
    return () => {
      preference.removeEventListener('change', updateMotion);
      document.removeEventListener('visibilitychange', updateVisibility);
    };
  }, []);

  useEffect(() => {
    if (!playing || hovered || focused || !visible) return;
    const timer = window.setTimeout(() => setActive((active + 1) % services.length), 7500);
    return () => window.clearTimeout(timer);
  }, [active, playing, hovered, focused, visible]);

  return <section className="hero frame" aria-label="Yubion services carousel"
    onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
    onFocus={() => setFocused(true)}
    onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
    <div className="scenes" aria-hidden="true">
      {services.map((service, index) => {
        const image = width => `https://images.unsplash.com/${service.image}?auto=format&fit=crop&w=${width}&q=82`;
        return <img key={service.id} className={active === index ? 'current' : ''}
          src={image(1440)} srcSet={[720, 1440, 2160].map(width => `${image(width)} ${width}w`).join(', ')}
          sizes="(min-width: 1440px) 1360px, 95vw" alt="" style={{ objectPosition: service.position }}
          fetchPriority={index === 0 ? 'high' : 'low'} decoding="async"/>;
      })}
    </div>
    <div className="hero-inner">
      <div className="scene-copy" key={slide.id} aria-live={playing ? 'off' : 'polite'}>
        <p className="eyebrow">{slide.name}</p>
        <p className="scene-title">{slide.title}</p>
        <p className="intro">{slide.intro}</p>
        <a className="button light" href={`#${slide.id}`}>Explore {slide.name.toLowerCase()}</a>
      </div>
      <div className="carousel-controls" aria-label="Slide controls">
        <div className="slide-buttons" aria-label="Choose a slide">
          {services.map((service, index) => <button key={service.id} type="button"
            aria-pressed={active === index} onClick={() => { setActive(index); setPlaying(false); }}>{service.name}</button>)}
        </div>
        <button className="play" type="button" onClick={() => setPlaying(!playing)}
          aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}>{playing ? 'Ⅱ' : '▶'}</button>
      </div>
    </div>
  </section>;
}

function ContactForm() {
  function composeEmail(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const name = fields.get('name').trim();
    const subject = fields.get('subject').trim() || 'Yubion inquiry';
    const message = fields.get('message').trim();
    const body = 'Name: ' + name + '\r\n\r\n' + message.replace(/\r?\n/g, '\r\n');
    window.location.href = `mailto:${contact}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return <form className="contact-form" onSubmit={composeEmail}>
    <label htmlFor="contact-name">Your name <span>(required)</span></label>
    <input id="contact-name" name="name" autoComplete="name" required pattern={'.*\\S.*'}/>
    <label htmlFor="contact-subject">Subject</label>
    <input id="contact-subject" name="subject"/>
    <label htmlFor="contact-message">Message</label>
    <textarea id="contact-message" name="message" rows="5"/>
    <button className="button" type="submit" aria-describedby="contact-note">Continue to email</button>
    <p id="contact-note">Opens a draft in your email app so you can send it.</p>
  </form>;
}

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
        <a className="brand" href="#main" onClick={() => setMenuOpen(false)}>
          <img src="./mark.svg" alt="" width="29" height="33"/> Yubion<span>LLC</span>
        </a>
        <button ref={menuButton} className="menu" aria-expanded={menuOpen} aria-controls="navigation"
          onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Close' : 'Menu'}</button>
        <nav id="navigation" className={menuOpen ? 'open' : ''} aria-label="Main navigation">
          {[['Services', '#services'], ['How we work', '#approach'], ['Contact', '#contact']].map(([label, href]) =>
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
        </nav>
        <a className="button header-contact" href="#contact">Let’s talk</a>
      </div>
    </header>
    <main id="main" tabIndex="-1">
      <h1 className="visually-hidden">Yubion LLC staffing, consulting, and web development</h1>
      <Hero/>
      <section className="frame section" id="services">
        <div className="section-heading">
          <h2>What we do</h2>
          <p>Bring us in to fill a role, plan a technology project, or deliver a website or application.</p>
        </div>
        <div className="cards">{services.map(service => <article key={service.id} id={service.id}>
          <h3>{service.name}</h3>
          <p>{service.description}</p>
          <p className="details">{service.details}</p>
        </article>)}</div>
      </section>
      <section className="approach" id="approach">
        <div className="frame section">
          <div className="section-heading"><h2>How we work</h2><p>Start with what you need and agree on a scope before work begins.</p></div>
          <div className="steps">
            <div><h3>Define the need</h3><p>Share the role, the business problem, or the product you have in mind.</p></div>
            <div><h3>Agree on a plan</h3><p>We outline the work, who’s responsible, and what a successful handoff looks like.</p></div>
            <div><h3>Deliver and hand off</h3><p>We coordinate interviews or deliver the agreed project with the information your team needs to take over.</p></div>
          </div>
        </div>
      </section>
      <section className="frame section contact" id="contact">
        <div><h2>Tell us what you need</h2><p>Share a little about the role or project you’re working on.</p>
          <p><a className="email-link" href={`mailto:${contact}`}>{contact}</a></p></div>
        <ContactForm/>
      </section>
    </main>
    <footer className="frame"><span>© {new Date().getFullYear()} Yubion LLC</span><a href="#main">Back to top</a></footer>
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
