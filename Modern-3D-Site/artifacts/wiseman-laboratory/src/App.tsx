import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { ArrowDownRight, ArrowUpRight, Beaker, BookOpen, Check, ChevronDown, Factory, FlaskConical, Leaf, Mail, Menu, Microscope, MoveRight, Network, Recycle, Send, Sprout, Target, Users, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import NotFound from '@/pages/not-found';

const queryClient = new QueryClient();

const imageUrls = {
  hero: 'https://base44.app/api/apps/6a6622ccc60b84318b61753d/files/mp/public/6a6622ccc60b84318b61753d/565f0d91d_wiseman_lab_researcher.jpg',
  culture: 'https://media.base44.com/images/public/whatsapp/6a6622ccc60b84318b61753d/your_agent/6a6622ccc60b84318b61753e/c44043a55_whatsapp_image_1026294556948544.jpg',
  bsf: 'https://base44.app/api/apps/6a6622ccc60b84318b61753d/files/mp/public/6a6622ccc60b84318b61753d/7fc88246d_bsf_photo4.jpg',
  bsfFacility: 'https://base44.app/api/apps/6a6622ccc60b84318b61753d/files/mp/public/6a6622ccc60b84318b61753d/e75ba290c_bsf_photo5.jpg',
  dryer: 'https://base44.app/api/apps/6a6622ccc60b84318b61753d/files/mp/public/6a6622ccc60b84318b61753d/c77f56fe3_wiseman_lab_solar_dryer1.jpg',
  lab: 'https://base44.app/api/apps/6a6622ccc60b84318b61753d/files/mp/public/6a6622ccc60b84318b61753d/e60291b01_lab_equipment.jpg',
};

const emailAddress = 'bisimwabenerick@gmail.com';
const formSubmitEndpoint = `https://formsubmit.co/ajax/${emailAddress}`;

async function sendWithFormSubmit(payload: Record<string, string>) {
  const response = await fetch(formSubmitEndpoint, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      _captcha: 'false',
      _template: 'table',
      ...payload,
    }),
  });

  if (!response.ok) {
    throw new Error(`FormSubmit returned ${response.status}`);
  }
}

function Nav() {
  const [open, setOpen] = useState(false);
  const links = [['About', '#about'], ['Research', '#research'], ['Systems', '#circular'], ['The Lab', '#lab'], ['Impact', '#impact']];
  return <header className="wl-nav">
    <div className="wl-nav-inner">
      <a className="wl-brand" href="#top" onClick={() => setOpen(false)} data-testid="link-home">
        <span className="wl-brand-mark"><img src="/wiseman-icon.jpeg" alt="" /></span>
        <span><span className="wl-brand-name">Wiseman Lab</span><span className="wl-brand-sub">Rwamwanja Rural Foundation</span></span>
      </a>
      <nav className="wl-nav-links" aria-label="Primary navigation">{links.map(([label, href]) => <a key={href} href={href} data-testid={`link-nav-${label.toLowerCase()}`}>{label}</a>)}<a className="wl-nav-cta" href="#contact" data-testid="link-nav-contact">Start a conversation</a></nav>
      <button className="wl-menu" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)} data-testid="button-mobile-menu">{open ? <X /> : <Menu />}</button>
      {open && <nav className="wl-mobile-nav" aria-label="Mobile navigation">{links.concat([['Contact', '#contact']]).map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)} data-testid={`link-mobile-${label.toLowerCase()}`}>{label}</a>)}</nav>}
    </div>
  </header>;
}

function Hero() {
  return <section className="wl-hero wl-3d-section" id="top">
    <img className="wl-hero-media" src={imageUrls.hero} alt="Researcher preparing liquid culture at Wiseman Laboratory" />
    <div className="wl-grid-lines" aria-hidden="true" />
    <div className="wl-hero-content wl-reveal">
      <h1>Science in service<br />of <em>community.</em></h1>
      <div className="wl-hero-bottom">
        <p className="wl-hero-intro">The research and innovation arm of Rwamwanja Rural Foundation. Refugee-led experiments in mycology, entomology and circular systems — built for the places they serve.</p>
        <div className="wl-hero-actions"><a href="#research" className="wl-btn wl-btn-primary" data-testid="link-explore-research">Explore the research <ArrowDownRight size={17} /></a><a href="#lab" className="wl-btn wl-btn-secondary" data-testid="link-visit-lab">See the lab <MoveRight size={17} /></a></div>
      </div>
    </div>
    <div className="wl-scroll-cue"><span /> Scroll to investigate</div>
  </section>;
}

function About() {
  const cards = [
    { icon: <Target />, title: 'Mission', text: 'Advance refugee-led scientific research in mycology, entomology and circular economy systems — turning displacement into discovery through open-source, low-cost solutions.' },
    { icon: <Network />, title: 'A living network', text: 'Research here is not extracted from community. It is shaped with farmers, learners and families who test what works in real conditions.' },
    { icon: <BookOpen />, title: 'Open by design', text: 'Protocols, curricula and evidence are made to travel — across settlements, institutions and the next generation of community scientists.' },
  ];
  return <section className="wl-section wl-intro wl-3d-section" id="about"><div className="wl-container">
    <div className="wl-intro-grid"><div><div className="wl-intro-index">01</div><div className="wl-ornament">The premise</div></div><div className="wl-intro-copy"><h2>Where displaced people become scientists.</h2><p>Based inside Rwamwanja Refugee Settlement in Kamwenge District, Uganda, Wiseman Laboratory conducts applied research in mushroom cultivation, Black Soldier Fly breeding, food preservation and integrated circular economy systems.</p><p>We are part of RRF, a refugee-led nonprofit serving 12,000+ beneficiaries across 7 refugee settlements for over 11 years. The work is grounded, practical and designed to be shared.</p></div></div>
    <div className="wl-mission-grid">{cards.map((card, i) => <article className="wl-mission-card" key={card.title} data-testid={`card-mission-${i}`}><div className="wl-icon-box">{card.icon}</div><h3>{card.title}</h3><p>{card.text}</p></article>)}</div>
  </div></section>;
}

const species = [
  ['Oyster', 'Pleurotus ostreatus · P. djamor', 'Adaptable, protein-rich, and suited to crop residues.'],
  ['Paddy Straw', 'Volvariella volvacea', 'A warm-climate species with strong local potential.'],
  ['Reishi', 'Ganoderma lucidum', 'A medicinal species under adaptation study.'],
  ["Lion's Mane", 'Hericium erinaceus', 'Exploring nutrition, culture and market value.'],
  ['Turkey Tail', 'Trametes versicolor', 'A resilient species for the culture library.'],
  ['Shiitake', 'Lentinula edodes', 'A high-value mushroom in controlled trials.'],
  ['Golden Oyster', 'Pleurotus citrinopileatus', 'A bright variety for tropical production systems.'],
];

function Research() {
  const [filter, setFilter] = useState('all');
  const shownSpecies = filter === 'species' ? species : species.slice(0, filter === 'methods' ? 4 : 7);
  return <section className="wl-section wl-research wl-3d-section" id="research"><div className="wl-container">
    <div className="wl-section-header"><div className="wl-eyebrow">02 / Applied research</div><h2>Small systems.<br /><span style={{ color: '#d8b247' }}>Serious questions.</span></h2><p>We build evidence around the constraints and possibilities of tropical African refugee contexts — then make the findings useful.</p><div className="wl-toggle-row" role="group" aria-label="Research filters">{[['all', 'All work'], ['methods', 'Propagation methods'], ['species', 'Species library']].map(([value, label]) => <button key={value} className={`wl-filter ${filter === value ? 'active' : ''}`} onClick={() => setFilter(value)} data-testid={`button-filter-${value}`}>{label}</button>)}</div></div>
    <div className="wl-research-grid">
      <article className="wl-research-feature" data-testid="card-research-mycology"><img src={filter === 'species' ? imageUrls.culture : imageUrls.hero} alt="Mushroom cultivation research at Wiseman Lab" /><div className="wl-arrow"><ArrowUpRight size={19} /></div><div className="wl-feature-content"><div className="wl-eyebrow">Research area 01 / Mycology</div><h3>Growing knowledge from the substrate up.</h3><p>Liquid culture, LC-to-LC transfer and grain-to-grain propagation make quality spawn more accessible. Three generations can turn one jar into 1,000 units.</p></div></article>
      <div className="wl-research-side">
        <article className="wl-research-item"><span className="num">01 / 03</span><div><FlaskConical /><h3>Liquid culture</h3><p>Locally available nutrient formulations. Faster colonization, repeatable genetics.</p></div></article>
        <article className="wl-research-item"><span className="num">02 / 03</span><div><Sprout /><h3>Species trials</h3><p>Seven species studied under tropical conditions, from oyster to shiitake.</p></div></article>
        <article className="wl-research-item"><span className="num">03 / 03</span><div><Microscope /><h3>Evidence library</h3><p>Protocols and performance data shaped for farmers, learners and partners.</p></div></article>
      </div>
    </div>
    <div className="wl-species">{shownSpecies.map(([name, latin, desc], i) => <article className="wl-species-card" key={name} data-testid={`card-species-${i}`}><h4>{name}</h4><p><em>{latin}</em></p><p>{desc}</p></article>)}</div>
  </div></section>;
}

function BSF() {
  return <section className="wl-section wl-bsflab wl-3d-section" id="bsf"><div className="wl-container"><div className="wl-bsf-grid"><div className="wl-bsf-image"><img src={imageUrls.bsf} alt="Black Soldier Fly research at Rwamwanja" /><div className="wl-bsf-ring"><div>Waste<br />becomes<br />resource.</div></div></div><div className="wl-bsf-copy"><div className="wl-eyebrow">03 / Entomology</div><h3>Black Soldier Fly, studied as a system.</h3><p>Our BSF Innovation Centre researches the full lifecycle of <em>Hermetia illucens</em> — from egg production and larval growth to harvesting, protein feed and frass fertilizer.</p><p>With breeding nets, substrate trials and ongoing selection for fast-growing, high-protein strains, the centre is turning organic waste into a local bioeconomy.</p><div className="wl-stat-line"><div className="wl-stat"><strong>500+</strong><span>kg waste / week</span></div><div className="wl-stat"><strong>35–42%</strong><span>larval protein</span></div><div className="wl-stat"><strong>6</strong><span>lifecycle stages</span></div></div></div></div></div></section>;
}

function Circular() {
  const steps = ['Organic waste enters the system', 'BSF larvae convert waste to protein', 'Frass returns nutrients to soil', 'Mushroom substrate grows food', 'Spent substrate feeds BSF larvae', 'Harvest supports household nutrition and income'];
  return <section className="wl-section wl-circular wl-3d-section" id="circular"><div className="wl-container"><div className="wl-circular-layout"><div className="wl-circular-copy"><div className="wl-eyebrow">04 / Integrated systems</div><h3>Nothing wasted.<br />Everything connected.</h3><p>The lab’s circular economy model links mushroom cultivation, BSF breeding, agriculture and food preservation into a loop that keeps value in the community.</p><div className="wl-ornament">A field model, not a metaphor</div></div><div className="wl-chain">{steps.map((step, i) => <div className="wl-chain-step" key={step}><div className="wl-chain-num">{String(i + 1).padStart(2, '0')}</div><div className="wl-chain-label">{step}</div></div>)}</div></div></div></section>;
}

function Lab() {
  const equipment = [{ icon: <Factory />, title: 'Spawn production', text: 'A fully operational facility at Base Camp II Village producing spawn for farmers across Rwamwanja.' }, { icon: <Beaker />, title: 'Culture library', text: 'Adapted mushroom strains and breeding lines documented for future research.' }, { icon: <FlaskConical />, title: 'Precision tools', text: 'Autoclave, laminar flow hood, BOD incubator and magnetic stirrer.' }, { icon: <Leaf />, title: 'Food preservation', text: 'Solar dryer trials extend fresh mushroom shelf life from 3–5 days to 12 months.' }];
  return <><section className="wl-section wl-lab wl-3d-section" id="lab"><div className="wl-container"><div className="wl-section-header"><div className="wl-eyebrow">05 / Infrastructure</div><h2>A working lab in a place where infrastructure is a question.</h2><p>Wiseman Laboratory is designed around access: appropriate tools, local materials, repeatable methods and a culture of learning that welcomes interns, farmers and academic partners.</p></div><div className="wl-lab-grid"><div className="wl-lab-image"><img src={imageUrls.lab} alt="Equipment inside Wiseman Laboratory" /><div className="wl-lab-caption">Equipment inventory / Base Camp II, Rwamwanja Refugee Settlement</div></div><div className="wl-equipment">{equipment.map((item, i) => <article className="wl-equipment-card" key={item.title} data-testid={`card-equipment-${i}`}>{item.icon}<h3>{item.title}</h3><p>{item.text}</p></article>)}</div></div></div></section><section className="wl-partnership wl-3d-section"><div className="wl-container wl-partnership-inner"><div><div className="wl-eyebrow">Learning is part of the infrastructure</div><h3>Come with a research question. Leave with a method.</h3></div><p>We welcome internships, academic partnerships and collaborators who want to study with — not just study about — refugee-led innovation.</p><a href="#contact" className="wl-btn wl-btn-primary" data-testid="link-partnership">Discuss a partnership <ArrowUpRight size={17} /></a></div></section></>;
}

function Impact() {
  const stats = [['12,000+', 'beneficiaries reached'], ['7', 'settlements served'], ['640+', 'vocational graduates'], ['500+', 'kg waste processed weekly'], ['11+', 'years in service'], ['7', 'mushroom species studied']];
  return <section className="wl-section wl-impact wl-3d-section" id="impact"><div className="wl-container"><div className="wl-impact-layout"><div className="wl-impact-intro"><div className="wl-eyebrow">06 / The measure</div><h2>Research is only real when it moves.</h2><p>From a culture bottle to a farmer’s shelf, the measure of this work is what becomes possible next.</p></div><div className="wl-impact-stats">{stats.map(([value, label], i) => <article className="wl-impact-stat" key={label} data-testid={`stat-impact-${i}`}><strong>{value}</strong><span>{label}</span></article>)}</div></div></div></section>;
}

function OpenKnowledge() {
  return <section className="wl-section wl-open wl-3d-section"><div className="wl-container"><div className="wl-open-layout"><div><div className="wl-eyebrow">07 / Open knowledge</div><h2>Useful knowledge should not be locked away.</h2><p>Wiseman Laboratory is building open-source cultivation protocols, training curricula, a specimen bank and peer-reviewed evidence for refugee-led mycology and entomology.</p><a className="wl-btn wl-btn-primary" href="#contact" data-testid="link-request-resources">Request the library <Send size={16} /></a></div><div className="wl-open-list"><div className="wl-open-item"><h3>Protocols</h3><p>Step-by-step methods designed for local materials and real constraints.</p></div><div className="wl-open-item"><h3>Training curricula</h3><p>Tools for learners, farmer groups and vocational pathways.</p></div><div className="wl-open-item"><h3>Academic exchange</h3><p>A hub for universities and institutions studying bioeconomy innovation.</p></div></div></div></div></section>;
}

function Contact() {
  const [contactStatus, setContactStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const submitContact = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') || '');
    const email = String(data.get('email') || '');
    const message = String(data.get('message') || '');
    setContactStatus('sending');
    try {
      await sendWithFormSubmit({
        _subject: `Wiseman Lab enquiry from ${name}`,
        form_type: 'Contact enquiry',
        name,
        email,
        message,
      });
      setContactStatus('success');
      event.currentTarget.reset();
    } catch {
      setContactStatus('error');
    }
  };
  const submitNewsletter = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('newsletter-name') || '');
    const email = String(data.get('newsletter-email') || '');
    setNewsletterStatus('sending');
    try {
      await sendWithFormSubmit({
        _subject: `Wiseman Lab newsletter sign-up: ${name}`,
        form_type: 'Newsletter sign-up',
        name,
        email,
        message: 'Please add me to Wiseman Laboratory updates.',
      });
      setNewsletterStatus('success');
      event.currentTarget.reset();
    } catch {
      setNewsletterStatus('error');
    }
  };
  return <><section className="wl-section wl-contact wl-3d-section" id="contact"><div className="wl-container"><div className="wl-contact-layout"><div className="wl-contact-copy"><div className="wl-eyebrow">08 / Open door</div><h2>Let’s make the next experiment useful.</h2><p>Reach the team about research, training, internships, academic partnership or community collaboration.</p><div className="wl-contact-detail"><a href={`mailto:${emailAddress}`} data-testid="link-email"><Mail size={17} /> {emailAddress}</a><a href="https://rrfuganda.org" target="_blank" rel="noreferrer" data-testid="link-rrf"><Network size={17} /> rrfuganda.org</a><span style={{ display: 'flex', gap: 12, alignItems: 'center', fontSize: '.9rem' }}><Users size={17} /> P.O. Box 1519, Kamwenge District, Uganda</span></div></div><form className="wl-form" onSubmit={submitContact} data-testid="form-contact"><div className="wl-form-grid"><div className="wl-field"><label htmlFor="contact-name">Your name</label><input id="contact-name" name="name" required placeholder="Name" data-testid="input-contact-name" /></div><div className="wl-field"><label htmlFor="contact-email">Email address</label><input id="contact-email" name="email" type="email" required placeholder="you@example.org" data-testid="input-contact-email" /></div><div className="wl-field full"><label htmlFor="contact-message">What are you exploring?</label><textarea id="contact-message" name="message" required placeholder="Tell the team a little about your question or idea." data-testid="input-contact-message" /></div></div><button type="submit" className="wl-btn wl-btn-primary" disabled={contactStatus === 'sending'} data-testid="button-submit-contact">{contactStatus === 'sending' ? 'Sending…' : 'Send message'} <ArrowUpRight size={16} /></button>{contactStatus === 'success' && <div className="wl-form-status" role="status" data-testid="status-contact"><Check size={15} style={{ verticalAlign: 'middle', marginRight: 5 }} /> Message sent successfully.</div>}{contactStatus === 'error' && <div className="wl-form-status wl-form-error" role="alert" data-testid="status-contact-error">We could not send your message. Please try again.</div>}</form></div></div></section><section className="wl-newsletter wl-3d-section" id="newsletter"><div className="wl-container wl-newsletter-inner"><div><div className="wl-eyebrow">Field notes / occasional</div><h2>Stay close to the work.</h2><p>New research, community milestones and practical knowledge from Rwamwanja — sent when there is something worth sharing.</p></div><form className="wl-news-form" onSubmit={submitNewsletter} data-testid="form-newsletter"><div className="wl-news-row"><input name="newsletter-name" required placeholder="Your name" aria-label="Your name" data-testid="input-newsletter-name" /><input name="newsletter-email" type="email" required placeholder="Email address" aria-label="Your email address" data-testid="input-newsletter-email" /><button className="wl-btn wl-btn-primary" type="submit" disabled={newsletterStatus === 'sending'} data-testid="button-submit-newsletter">{newsletterStatus === 'sending' ? 'Sending…' : 'Join'} <Send size={15} /></button></div>{newsletterStatus === 'success' && <div className="wl-form-status" role="status" data-testid="status-newsletter">You’re subscribed successfully.</div>}{newsletterStatus === 'error' && <div className="wl-form-status wl-form-error" role="alert" data-testid="status-newsletter-error">We could not complete your signup. Please try again.</div>}</form></div></section></>;
}

function Footer() {
  return <footer className="wl-footer"><div className="wl-container"><div className="wl-footer-top"><div><a className="wl-brand" href="#top" data-testid="link-footer-home"><span className="wl-brand-mark"><img src="/wiseman-icon.jpeg" alt="" /></span><span><span className="wl-brand-name">Wiseman Lab</span><span className="wl-brand-sub">Rwamwanja Rural Foundation</span></span></a><p>Refugee-led science made visible from Rwamwanja Refugee Settlement, Uganda.</p></div><div className="wl-footer-links"><a href="#research">Research</a><a href="#lab">Infrastructure</a><a href="#impact">Impact</a><a href="#contact">Contact</a></div></div><div className="wl-footer-bottom"><span>© {new Date().getFullYear()} Rwamwanja Rural Foundation</span><span>Men and women in service for others.</span></div></div></footer>;
}

function Home() {
  useEffect(() => {
    document.title = 'Wiseman Laboratory — Refugee-led science made visible';
    const description = 'Wiseman Laboratory is the research and innovation arm of Rwamwanja Rural Foundation, advancing refugee-led science in mycology, entomology and circular economy systems.';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) { meta = document.createElement('meta'); meta.setAttribute('name', 'description'); document.head.appendChild(meta); }
    meta.setAttribute('content', description);
    const sections = document.querySelectorAll<HTMLElement>('.wl-3d-section');
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('is-visible');
    }), { threshold: 0.12 });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  return <div className="wl-page"><Nav /><main><Hero /><About /><Research /><BSF /><Circular /><Lab /><Impact /><OpenKnowledge /><Contact /></main><Footer /></div>;
}

function Router() { return <Switch><Route path="/" component={Home} /><Route component={NotFound} /></Switch>; }
function App() { return <QueryClientProvider client={queryClient}><TooltipProvider><WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}><Router /></WouterRouter><Toaster /></TooltipProvider></QueryClientProvider>; }
export default App;