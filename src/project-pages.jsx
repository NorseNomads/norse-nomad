import React from 'react';
import './project-pages.css';
import { ethosProject, communityProject, communityConcepts } from './project-pages-data.js';

const pillars = [
  ['Courage','Face fear and adversity thoughtfully.','Take a manageable, safe step toward a task you have been avoiding.','Days 1–3'],
  ['Honor','Keep your word, tell the truth, and repair mistakes.','Address one neglected promise honestly.','Days 4–6'],
  ['Wisdom','Seek knowledge, listen, and change your mind when evidence demands it.','Check a historical claim and record what you learned.','Days 7–9'],
  ['Discipline','Choose habits that serve your purpose without neglecting rest.','Choose one realistic routine and practice it.','Days 10–12'],
  ['Resilience','Adapt after hardship; accept help and respect your own limits.','Review a setback and make a realistic alternative plan.','Days 13–15'],
  ['Self-Reliance','Build useful skills while recognizing when to seek support.','Learn a practical household, creative, or technical skill.','Days 16–18'],
  ['Loyalty','Be dependable without excusing wrongdoing.','Check in with someone and follow through on a commitment.','Days 19–21'],
  ['Hospitality','Treat people with dignity and generosity within your means.','Offer one useful act of welcome or kindness.','Days 22–24'],
  ['Stewardship','Care for shared resources and the natural world.','Maintain an item or care for a shared place with permission.','Days 25–27'],
  ['Legacy','Leave something useful for the people who follow.','Preserve a lesson, create something, or teach a skill.','Days 28–30']
];

const communityValues = [
  ['Dignity & equal treatment','Every resident deserves the same basic respect, rights, and fair procedures. Participation is open regardless of race, ethnicity, ancestry, religion, gender, disability, or economic circumstances.'],
  ['Liberty & responsibility','Protect privacy, individual conscience, property, peaceful dissent, and the freedom to leave. Honor agreements and contribute according to ability.'],
  ['Cooperative living','Explore shared land ownership and affordable, long-term housing with clear terms, lawful tenancy protections, and independent financial oversight.'],
  ['Knowledge & craftsmanship','Combine modern science, technology, practical skills, and voluntary cultural learning. Share useful knowledge across generations.'],
  ['Stewardship','Care for shared spaces, land and resources. Plan for water, sanitation, reliable infrastructure and environmental responsibilities.'],
  ['Accountable governance','Work toward transparent resident decision-making, documented rules, impartial appeals and peaceful dispute resolution. No leader is above the law.']
];

const development = [
  ['01','Create the legal and practical foundation','Confirm lawful governance, fair housing rules, transparent finances, and independent oversight before collecting money or offering housing.'],
  ['02','Evaluate land and feasibility','Assess zoning, healthcare and transport access, water, sewer, power, internet, accessibility, environmental conditions and total cost. No site has been selected.'],
  ['03','Plan homes and shared facilities','Explore housing, a gathering hall, gardens, greenhouses, workshops and a library. Each proposed facility depends on resources and professional assessment.'],
  ['04','Build a sustainable community','Only after required approvals, financing, and safe infrastructure are secured could development or housing arrangements proceed.']
];

function ProjectHero({project, primary, primaryHref, secondary, secondaryHref, children}) {
  return <header className="nn-project-hero">
    <div className="nn-project-frame nn-project-hero-grid">
      <div>
        <a className="nn-project-back" href="/explore">← Explore Norse Nomad</a>
        <p className="nn-project-kicker">{project.kicker}</p>
        <h1>{project.title}</h1>
        <p className="nn-project-motto">{project.motto}</p>
        <p className="nn-project-intro">{project.summary}</p>
        {children}
        <nav className="nn-project-actions" aria-label="On this page"><a className="nn-project-button" href={primaryHref}>{primary} <span aria-hidden="true">↓</span></a><a className="nn-project-button nn-project-button-secondary" href={secondaryHref}>{secondary} <span aria-hidden="true">↓</span></a></nav>
      </div>
      <div className="nn-project-symbol"><img src={project.emblem} width="640" height="640" alt={project.emblemAlt}/><p>{project.emblemCaption}</p></div>
    </div>
  </header>;
}

function Section({id, eyebrow, title, children}) {
  return <section id={id} className="nn-project-section" aria-labelledby={id+'-heading'}><div className="nn-project-frame">
    <header className="nn-project-section-head"><p className="nn-project-kicker">{eyebrow}</p><h2 id={id+'-heading'}>{title}</h2></header>
    {children}
  </div></section>;
}

function Related({ethos}) {
  const project = ethos ? communityProject : ethosProject;
  return <section className="nn-project-related"><div className="nn-project-frame"><p className="nn-project-kicker">RELATED PROJECT</p><h2><a href={project.path}>{project.title} <span aria-hidden="true">→</span></a></h2><p>{ethos ? 'A separate proposal to put shared values into a practical, inclusive community.' : 'Explore a voluntary, nonreligious approach to putting Norse-inspired values into everyday practice.'}</p><a className="nn-project-textlink" href={project.path}>Explore the project →</a></div></section>;
}

export function NorthernEthos() {
  return <article className="nn-project nn-project-ethos">
    <ProjectHero project={ethosProject} primary="Read the manifesto" primaryHref="#ethos-manifesto" secondary="Start the 30-day practice" secondaryHref="#ethos-practice"><p className="nn-project-status">A voluntary philosophy. No ancestry, religion, or purchases required.</p></ProjectHero>
    <Section id="ethos-manifesto" eyebrow="01 / FOUNDING MANIFESTO" title="The modern Viking way of life">
      <div className="nn-project-prose">
        <p className="nn-project-lead">The Northern Ethos is a way of life inspired by the wisdom, traditions and enduring spirit of the Norse world.</p>
        <p>We do not seek to recreate the Viking Age. We believe strength is measured not only by physical power, but by character, perseverance, and the ability to endure hardship.</p>
        <p>We value independence without selfishness, courage without recklessness, strength without cruelty, and loyalty without blind obedience. Honor is earned through actions, trust is built through consistency, and wisdom comes through experience and a willingness to learn.</p>
        <p>We recognize the past without glorifying its injustices. Our purpose is not to become people from another age, but to become better people in our own. The Northern Ethos demands no particular ancestry, religion, clothing or social standing. It is demonstrated through how we live.</p>
        <p className="nn-project-quote">We honor the past. We live with purpose. We build for the future.</p>
      </div>
    </Section>
    <Section id="ethos-pillars" eyebrow="02 / THE TEN PILLARS" title="Values put into practice">
      <p className="nn-project-section-description">A modern framework for character, purpose, and responsibility.</p>
      <ol className="nn-project-card-grid nn-project-pillars">{pillars.map(([title,desc],index)=><li className="nn-project-card" key={title}><span className="nn-project-number">{String(index+1).padStart(2,'0')}</span><h3>{title}</h3><p>{desc}</p></li>)}</ol>
    </Section>
    <Section id="ethos-practice" eyebrow="03 / A 30-DAY PRACTICE" title="Begin where you are">
      <div className="nn-project-prose"><p>Each three-day block introduces a pillar: choose a task, act, and reflect. Adapt the pace to your time, resources, and abilities. No punishment for missing a day and no competition.</p></div>
      <ol className="nn-project-practice-list">{pillars.map(([title,,task,days])=><li key={title}><span>{days}</span><div><h3>{title}</h3><p>{task}</p></div></li>)}</ol>
      <p className="nn-project-note">After day 30, consider which two pillars most need attention and keep working on them at a pace that suits your life.</p>
    </Section>
    <Section id="ethos-foundations" eyebrow="04 / EVIDENCE & INTERPRETATION" title="Ancient sources, modern commitments">
      <div className="nn-project-prose"><p>Hávamál, surviving in a medieval Icelandic manuscript, offers literary reflections on judgment, friendship, hospitality, and reputation. It is not a universal Viking Age moral code. The ten pillars and practices above are modern ethical adaptations, informed by historical evidence but explicitly committed to dignity, consent, equality and nonviolence.</p><ul className="nn-project-reading"><li><a href="/blog/havamal-viking-wisdom-without-religion">Hávamál: what it means to be a heathen today →</a></li><li><a href="/blog/did-vikings-live-by-nine-noble-virtues">Did Vikings live by the Nine Noble Virtues? →</a></li><li><a href="/sources">How Norse Nomad handles historical sources →</a></li></ul></div>
      <aside className="nn-project-callout"><p className="nn-project-kicker">THE FOUNDING HANDBOOK</p><h3>Ancient wisdom. Modern purpose.</h3><p>The full handbook is being prepared for free public release after editorial review. In the meantime, the pillars and practical programme here provide an introduction. You can follow updates through the existing Norse Nomad channels.</p><a className="nn-project-textlink" href="/social">Norse Nomad social updates →</a> <a className="nn-project-textlink" href="#raven-dispatch">The Raven’s Dispatch ↓</a></aside>
    </Section>
    <Related ethos/>
  </article>;
}

export function CommunityProject() {
  return <article className="nn-project nn-project-community">
    <ProjectHero project={communityProject} primary="Explore the proposal" primaryHref="#community-vision" secondary="Project status" secondaryHref="#community-status"><p className="nn-project-status">Planning-stage concept · No land acquired · No housing offered</p><p className="nn-project-equality"><strong>Equal opportunity is foundational.</strong> This proposed community is open to people regardless of race, ethnicity, ancestry, religion, gender, disability or economic circumstances. Cultural participation is voluntary.</p></ProjectHero>
    <Section id="community-vision" eyebrow="01 / THE VISION" title="A place built around shared responsibility">
      <div className="nn-project-prose"><p className="nn-project-lead">Imagine a place where affordable living, practical knowledge, individual liberty, and a genuine sense of community can coexist.</p><p>{communityProject.title} is a proposal for a permanent, multigenerational, secular residential community inspired by Norse and Scandinavian heritage. It explores how cooperative housing and shared facilities might support independent lives, education, craftsmanship, and mutual care.</p><p>The cultural inspiration is voluntary. Nobody is required to share a particular faith, ancestry, or lifestyle. This is a modern concept rather than an attempt to recreate Viking Age social structures.</p></div>
    </Section>
  <Section id="community-concepts" eyebrow="02 / CONCEPT ARTWORK" title="Visualizing possible shared spaces">
      <p className="nn-project-section-description">AI-generated architectural concepts only. These images are not photographs of an existing settlement, available houses, a chosen site, or approved construction plans.</p>
      <div className="nn-project-gallery">
        {communityConcepts.map(concept=><figure className="nn-project-figure" key={concept.image}><img loading="lazy" decoding="async" width="960" height="960" src={concept.image} alt={concept.alt}/><figcaption><span>AI-GENERATED CONCEPT</span><h3>{concept.title}</h3><p>{concept.description}</p></figcaption></figure>)}
      </div>
    </Section>
    <Section id="community-principles" eyebrow="03 / PROPOSED FOUNDING CHARTER" title="The principles that guide the proposal">
      <div className="nn-project-card-grid">{communityValues.map(([title,desc],index)=><article className="nn-project-card" key={title}><span className="nn-project-number">{String(index+1).padStart(2,'0')}</span><h3>{title}</h3><p>{desc}</p></article>)}</div>
      <p className="nn-project-note">These are proposed principles. Any eventual housing arrangements must be lawful, transparent, consistently applied, accessible, and nondiscriminatory, and must protect individual rights and reasonable accommodations.</p>
    </Section>
    <Section id="community-development" eyebrow="04 / DEVELOPMENT ROADMAP" title="From a proposal to a realistic plan">
      <ol className="nn-project-practice-list">{development.map(([n,title,desc])=><li key={n}><span>PHASE {n}</span><div><h3>{title}</h3><p>{desc}</p></div></li>)}</ol>
    </Section>
    <Section id="community-status" eyebrow="05 / WHERE THINGS STAND" title="A project in development, not an established settlement">
      <div className="nn-project-prose"><p>There is no acquired property, legally established community organization, or available housing. The governance ideas, infrastructure, membership rules, and budgets remain provisional and require independent professional and legal review.</p><p>There is no residential application, paid membership, fundraising campaign, or reservation on this page. No housing, employment, ownership, return on investment, or tax deductibility is promised.</p><p>General questions about the proposal can be sent through Norse Nomad’s existing contact page; please do not submit financial, medical, identity, or other sensitive information.</p><a className="nn-project-button nn-project-button-secondary" href="/contact">Contact Norse Nomad →</a></div>
    </Section>
    <Related ethos={false}/>
  </article>;
}
