import React from 'react';
import './project-pages.css';
import { ethosProject, magicProject } from './project-pages-data.js';

const pillars = [
  ['Courage','Face fear and adversity thoughtfully.','Write the first sentence of a difficult message you’ve been putting off.','Days 1–3'],
  ['Honor','Keep your word, tell the truth, and repair mistakes.','Keep a promise you put off, or tell the person when you can make good on it.','Days 4–6'],
  ['Wisdom','Seek knowledge, listen, and change your mind when evidence demands it.','Check a historical claim and record what you learned.','Days 7–9'],
  ['Discipline','Choose habits that serve your purpose without neglecting rest.','Pick one task you can repeat for ten minutes at the same time each day.','Days 10–12'],
  ['Resilience','Adapt after hardship. Accept help and respect your limits.','Think of a plan that fell through. Write down one other way to reach the same goal.','Days 13–15'],
  ['Self-Reliance','Build useful skills while recognizing when to seek support.','Learn a practical household, creative, or technical skill.','Days 16–18'],
  ['Loyalty','Be dependable without excusing wrongdoing.','Check in with someone and follow through on a commitment.','Days 19–21'],
  ['Hospitality','Treat people with dignity and generosity within your means.','Make room at the table for someone who might otherwise sit alone.','Days 22–24'],
  ['Stewardship','Care for shared resources and the natural world.','Maintain an item or care for a shared place with permission.','Days 25–27'],
  ['Legacy','Leave something useful for the people who follow.','Preserve a lesson, create something, or teach a skill.','Days 28–30']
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

export function NorthernEthos() {
  return <article className="nn-project nn-project-ethos">
    <ProjectHero project={ethosProject} primary="Read the manifesto" primaryHref="#ethos-manifesto" secondary="Start the 30-day practice" secondaryHref="#ethos-practice"><p className="nn-project-status">A voluntary philosophy. No ancestry, religion, or purchases required.</p></ProjectHero>
    <Section id="ethos-manifesto" eyebrow="01 / FOUNDING MANIFESTO" title="The modern Viking way of life">
      <div className="nn-project-prose">
        <p className="nn-project-lead">The Northern Ethos is a way of life inspired by the wisdom, traditions and enduring spirit of the Norse world.</p>
        <p>We measure strength by the promises we keep, the help we offer and how we face the next day when life gets hard.</p>
        <p>We value independence without selfishness, courage without recklessness, strength without cruelty, and loyalty without blind obedience. Honor is earned through actions, trust is built through consistency, and wisdom comes through experience and a willingness to learn.</p>
        <p>We recognize the past without glorifying its injustices. We take responsibility for the choices we make today. Anyone can practice these values, whatever their background or beliefs.</p>
        <p className="nn-project-quote">We honor the past. We live with purpose. We build for the future.</p>
      </div>
    </Section>
    <Section id="ethos-pillars" eyebrow="02 / THE TEN PILLARS" title="Values put into practice">
      <p className="nn-project-section-description">A modern framework for character, purpose, and responsibility.</p>
      <ol className="nn-project-card-grid nn-project-pillars">{pillars.map(([title,desc],index)=><li className="nn-project-card" key={title}><span className="nn-project-number">{String(index+1).padStart(2,'0')}</span><h3>{title}</h3><p>{desc}</p></li>)}</ol>
    </Section>
    <Section id="ethos-practice" eyebrow="03 / A 30-DAY PRACTICE" title="Begin where you are">
      <div className="nn-project-prose"><p>Give each pillar three days. On the first, choose a task. On the second, do it. On the third, look back at what changed. If life interrupts, pick up where you left off.</p></div>
      <ol className="nn-project-practice-list">{pillars.map(([title,,task,days])=><li key={title}><span>{days}</span><div><h3>{title}</h3><p>{task}</p></div></li>)}</ol>
      <p className="nn-project-note">After day 30, consider which two pillars most need attention and keep working on them at a pace that suits your life.</p>
    </Section>
    <Section id="ethos-foundations" eyebrow="04 / EVIDENCE & INTERPRETATION" title="Ancient sources, modern commitments">
      <div className="nn-project-prose"><p>Hávamál, surviving in a medieval Icelandic manuscript, offers literary reflections on judgment, friendship, hospitality, and reputation. The ten pillars are a modern interpretation. We cannot assume everyone in the Viking Age shared one moral code.</p><ul className="nn-project-reading"><li><a href="/blog/havamal-viking-wisdom-without-religion">What Hávamál means to a heathen today →</a></li><li><a href="/blog/did-vikings-live-by-nine-noble-virtues">Did Vikings live by the Nine Noble Virtues? →</a></li><li><a href="/sources">How Norse Nomad handles historical sources →</a></li></ul></div>
      <aside className="nn-project-callout"><p className="nn-project-kicker">A PLACE TO BEGIN</p><h3>Ancient wisdom. Modern purpose.</h3><p>Start with one promise you can keep today. Write it down and check back tonight. That is enough for a first day.</p><a className="nn-project-textlink" href="/social">Norse Nomad social updates →</a> <a className="nn-project-textlink" href="#raven-dispatch">The Raven’s Dispatch ↓</a></aside>
    </Section>
  </article>;
}

export function LostMagic() {
  return <article className="nn-project nn-lost">
    <header className="nn-project-hero">
      <img src={magicProject.emblem} width="1160" height="653" alt={magicProject.emblemAlt} fetchPriority="high"/>
      <div className="nn-project-frame">
        <a className="nn-project-back" href="/explore">← Explore Norse Nomad</a>
        <p className="nn-project-kicker">NORSE NOMAD / SAGA &amp; ARCHAEOLOGY</p>
        <h1>{magicProject.title}</h1>
        <p className="nn-project-intro">A saga tells us who sang, who listened and what happened next. It leaves us without a single line of the song.</p>
        <nav className="nn-project-actions" aria-label="Explore the collection"><a className="nn-project-button" href="#the-song">Read the first entry ↓</a><a className="nn-project-button nn-project-button-secondary" href="#collection">Browse the collection ↓</a></nav>
      </div>
    </header>
    <p className="nn-project-frame nn-lost-credit">AI illustration of the saga scene. Details of the hall and clothing are imagined.</p>
    <Section id="the-song" eyebrow="01 / GREENLAND · EIRÍKS SAGA RAUÐA" title="The woman who remembered the song">
      <div className="nn-project-prose">
        <p className="nn-project-lead">Food is running short. A farmer in Greenland wants an answer to one question. How much longer will this last?</p>
        <p>In chapter four of <em>The Saga of Erik the Red</em>, Þorbjörg the seeress arrives wearing a blue cloak and carrying a staff. The household has prepared a seat for her. But when she asks for women who know the song she needs, nobody comes forward.</p>
        <p>Then Guðríðr speaks. Her foster mother taught her a song back in Iceland. She remembers it, but as a Christian she hesitates to take part. Eventually she agrees. The women stand in a circle around the platform, and Guðríðr sings.</p>
        <p>Þorbjörg says the singing drew listeners who had turned away before. She can now see what was hidden. She tells the farmer that the shortage will ease in spring.</p>
        <aside className="nn-project-callout"><p className="nn-project-kicker">A LINE FROM THE SAGA</p><p className="nn-project-quote" lang="non">“Slógu þá konur hring um hjallinn, en Þorbjörg sat á uppi.”</p><p>“The women then formed a circle around the platform, and Þorbjörg sat above them.”</p><p className="nn-project-note">Norse Nomad translation. The narrator gives the song’s name as <em lang="non">Varðlokur</em> in this edition. Neither the lyrics nor the melody appear in the passage.</p></aside>
        <p>That gap matters. We can read the story aloud today. Anyone singing the missing words would have to compose them or draw them from another source.</p>
        <h3>What can a staff tell us?</h3>
        <p>A woman buried at Fyrkat in Denmark had a metal staff among her grave goods. The National Museum of Denmark considers whether she was a seeress. The find gives us a real object to compare with the story, but it cannot tell us what she said, sang or believed.</p>
        <details open><summary>Read the sources</summary>
          <ul className="nn-project-reading">
            <li><a href="https://sagadb.org/files/pdf/eiriks_saga_rauda.on.pdf#page=4">Eiríks saga rauða · chapter 4, Old Norse (PDF) →</a></li>
            <li><a href="https://www.sagadb.org/files/html/eiriks_saga_rauda.en.html">The Saga of Erik the Red · chapter 4 in English →</a></li>
            <li><a href="https://en.natmus.dk/historical-knowledge/denmark/prehistoric-period-until-1050-ad/the-viking-age/religion-magic-death-and-rituals/a-seeress-from-fyrkat/">National Museum of Denmark · A seeress from Fyrkat? →</a></li>
          </ul>
        </details>
      </div>
    </Section>
    <Section id="collection" eyebrow="EXPLORE THE COLLECTION" title="Where the evidence leads">
      <div className="nn-project-card-grid">
        {[
          ['/mythology/seidr-volur-and-magic','Seiðr and the seeress','What did people ask a traveling seeress to do?'],
          ['/runes/runes-and-magic','Runes and magic','How can we tell a charm from an everyday inscription?'],
          ['/mythology/freya-seidr-love-and-war','Freyja and seiðr','Why do stories connect a goddess of desire and wealth with magic?']
        ].map(([href,title,text])=><a key={href} className="nn-project-card" href={href}><h3>{title} →</h3><p>{text}</p></a>)}
      </div>
    </Section>
  </article>;
}
