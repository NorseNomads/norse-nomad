import React from 'react';
import './hire-me.css';

const emailLink = 'mailto:contact@norsenomad.com?subject=Design%20project%20inquiry';
const projects = [
  { slug: 'congress-flips', title: 'Congress Flips — Now What?', category: 'POLITICAL COMMENTARY', alt: 'Donald Trump beside a blue-lit Capitol with the headline Congress Flips — Now What?', description: 'A recognizable face, a two-word question, and a shift from red to blue give a political story an immediate visual hook.' },
  { slug: 'who-really-decides', title: 'Who Really Decides?', category: 'POLITICS & INFLUENCE', alt: 'A fictional politician beside the US Capitol and a chess piece with the headline Who Really Decides?', description: 'A guarded expression and a chess motif turn an abstract subject—political influence—into a clear question. The politician is fictional.' },
  { slug: 'priced-out', title: 'Priced Out', category: 'ECONOMICS & SOCIETY', alt: 'A concerned woman looks toward a home on a high platform beside an oversized key, with the headline Priced Out', description: 'An unreachable home makes housing affordability tangible. The human expression gives the visual metaphor an emotional center.' },
  { slug: 'anger-sells', title: 'Anger Sells', category: 'MEDIA & TECHNOLOGY', alt: 'A smartphone containing gears and a red heart notification beside the headline Anger Sells', description: 'A familiar notification caught in machinery illustrates the attention economy, with one bold color carrying the focal point.' }
];

export default function HireMe() {
  return <main className="hire-page">
    <section className="hire-hero" aria-labelledby="hire-title">
      <div className="hire-hero-copy">
        <p className="hire-eyebrow">ERIN CARNEY / GRAPHIC DESIGNER</p>
        <h1 id="hire-title">Give your story<br/>a <span>stronger image.</span></h1>
        <p className="hire-dek">YouTube thumbnails, social graphics, and visual storytelling. Over 20 years of design and layout experience, with Photoshop and AI tools in the creative toolkit.</p>
        <div className="hire-actions"><a className="hire-button" href={emailLink}>LET’S TALK ABOUT YOUR PROJECT <span aria-hidden="true">↗</span></a><a className="hire-text-link" href="#selected-work">VIEW THE WORK <span aria-hidden="true">↓</span></a></div>
        <div className="hire-disciplines"><span>YOUTUBE THUMBNAILS</span><span>SOCIAL GRAPHICS</span><span>LAYOUT & DESIGN</span></div>
      </div>
      <figure className="hire-feature">
        <a href="/images/portfolio/congress-flips.webp" target="_blank" rel="noopener noreferrer" aria-label="View Congress Flips thumbnail at full size (opens in a new tab)"><img src="/images/portfolio/congress-flips.webp" width="1672" height="941" alt={projects[0].alt} fetchPriority="high"/></a>
        <figcaption><span>FEATURED THUMBNAIL CONCEPT</span><span>POLITICAL COMMENTARY / 16:9</span></figcaption>
      </figure>
    </section>

    <section id="selected-work" className="hire-work" aria-labelledby="hire-work-title">
      <div className="hire-section-heading"><div><p className="hire-eyebrow">THE PORTFOLIO</p><h2 id="hire-work-title">Selected thumbnail concepts.</h2></div><p>Bold subjects. Clear hierarchy.<br/>A story you can see at a glance.</p></div>
      <p className="hire-concept-note">AI-assisted editorial concepts created with ChatGPT image generation. These are unpublished portfolio samples, with no channel performance or CTR results claimed. Political imagery is shown as design work.</p>
      <div className="hire-projects">{projects.map((project, index) => <article className="hire-project" key={project.slug}>
        <a className="hire-project-image" href={'/images/portfolio/' + project.slug + '.webp'} target="_blank" rel="noopener noreferrer" aria-label={'View ' + project.title + ' at full size (opens in a new tab)'}><img src={'/images/portfolio/' + project.slug + '.webp'} width="1672" height="941" alt={project.alt} loading="lazy" decoding="async"/><span className="hire-image-action">VIEW FULL SIZE ↗</span></a>
        <div className="hire-project-meta"><span>{String(index + 1).padStart(2, '0')} / {project.category}</span><span>CONCEPT</span></div>
        <h3>{project.title}</h3><p>{project.description}</p>
      </article>)}</div>
    </section>

    <section className="hire-services" aria-labelledby="hire-services-title">
      <div className="hire-section-heading"><div><p className="hire-eyebrow">WHAT I CAN HELP WITH</p><h2 id="hire-services-title">From the first idea<br/>to the final graphic.</h2></div><p>Design for creators, small businesses,<br/>and projects with something to say.</p></div>
      <div className="hire-service-grid">
        <article><span>01</span><h3>YouTube thumbnails</h3><p>Concept development, visual hooks, expressive subjects, and readable typography for commentary, essays, gaming, and storytelling.</p></article>
        <article><span>02</span><h3>Social & brand graphics</h3><p>Promotional posts, covers, campaign graphics, and coordinated visuals that give your project a consistent identity.</p></article>
        <article><span>03</span><h3>Layout & visual storytelling</h3><p>Page layout, digital publications, image editing, and graphics that bring text and imagery together with purpose.</p></article>
      </div>
    </section>

    <section className="hire-approach" aria-labelledby="hire-approach-title"><div><p className="hire-eyebrow">THE PERSON BEHIND THE WORK</p><h2 id="hire-approach-title">Experienced eye.<br/>Curious approach.</h2></div><div><p>I’m Erin Carney, the creator of Norse Nomad. My background spans graphic design, layout, video editing, and 3D modeling. I enjoy turning a rough idea into something people want to look at.</p><p>For thumbnails, I start with the story’s central question, explore visual directions, and refine the strongest composition. Large-screen detail and small-screen clarity both matter. Feedback and revisions are part of the process.</p><p className="hire-tool-note">TOOLS & EXPERIENCE <span>Photoshop · ChatGPT image generation · Video editing · Blender</span></p></div></section>

    <section className="hire-contact" aria-labelledby="hire-contact-title"><p className="hire-eyebrow">HAVE A PROJECT IN MIND?</p><h2 id="hire-contact-title">Let’s make something<br/>worth looking at.</h2><p>Send me your brief, a few references, the deliverables you need, and your timeline. We can start with a single paid project.</p><a className="hire-button" href={emailLink}>EMAIL ME ABOUT YOUR PROJECT <span aria-hidden="true">↗</span></a><a className="hire-email" href={emailLink}>contact@norsenomad.com</a></section>
  </main>;
}
