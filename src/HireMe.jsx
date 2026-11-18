import React from 'react';
import './hire-me.css';

const socialOfferEmail = 'mailto:contact@norsenomad.com?subject='+encodeURIComponent('$25 custom social graphic inquiry')+'&body='+encodeURIComponent('Platform and size:\nText for the graphic:\nPreferred colors/style:\nPhotos or logo I can provide:\nPreferred deadline:\n');
const emailLink = 'mailto:contact@norsenomad.com?subject=Design%20project%20inquiry';
const projects = [
  { slug: 'congress-flips', title: 'Congress Flips — Now What?', category: 'POLITICAL COMMENTARY', alt: 'Donald Trump beside a blue-lit Capitol with the headline Congress Flips — Now What?', description: 'A recognizable face, a two-word question, and a shift from red to blue give a political story an immediate visual hook.' },
  { slug: 'who-really-decides', title: 'Who Really Decides?', category: 'POLITICS & INFLUENCE', alt: 'A fictional politician beside the US Capitol and a chess piece with the headline Who Really Decides?', description: 'A guarded expression and a chess motif turn an abstract subject—political influence—into a clear question. The politician is fictional.' },
  { slug: 'priced-out', title: 'Priced Out', category: 'ECONOMICS & SOCIETY', alt: 'A concerned woman looks toward a home on a high platform beside an oversized key, with the headline Priced Out', description: 'An unreachable home makes housing affordability tangible. The human expression gives the visual metaphor an emotional center.' },
  { slug: 'anger-sells', title: 'Anger Sells', category: 'MEDIA & TECHNOLOGY', alt: 'A smartphone containing gears and a red heart notification beside the headline Anger Sells', description: 'A familiar notification caught in machinery illustrates the attention economy, with one bold color carrying the focal point.' }
];

const socialProjects = [
  { slug: 'daybreak-cafe', title: 'Daybreak Café', category: 'FOOD & HOSPITALITY', alt: 'Daybreak Café social graphic featuring iced coffee, a croissant, and the headline Your Morning, Upgraded', description: 'Warm product imagery, spacious typography, and a simple promise for a welcoming café campaign.' },
  { slug: 'momentum-fitness', title: 'Momentum Fitness', category: 'FITNESS & WELLNESS', alt: 'A woman training with battle ropes beside the headline Show Up. Get Strong.', description: 'A strong human focal point, energetic lime accents, and a direct call to action for a training promotion.' },
  { slug: 'verdant-serum', title: 'Verdant Daily Serum', category: 'BEAUTY & PRODUCT', alt: 'Green Verdant serum bottle on a stone plinth beside the headline A Moment for You', description: 'Soft light, restrained color, and an uncluttered product composition establish a calm skincare identity.' },
  { slug: 'nightshift-gaming', title: 'Nightshift Gaming', category: 'GAMING & ENTERTAINMENT', alt: 'An explorer faces a glowing alien portal beside the headline Tonight, We Explore', description: 'A cinematic world, electric color, and a clear event hierarchy give a gaming promotion an adventurous tone.' }
];

export default function HireMe() {
  return <main className="hire-page">
    <section className="hire-hero" aria-labelledby="hire-title">
      <div className="hire-hero-copy">
        <p className="hire-eyebrow">ERIN CARNEY / GRAPHIC DESIGNER</p>
        <h1 id="hire-title">Give your story<br/>a <span>stronger image.</span></h1>
        <p className="hire-dek">YouTube thumbnails, social graphics, publications, and visual storytelling. Over 20 years of design and layout experience, with Photoshop and AI tools in the creative toolkit.</p>
        <div className="hire-actions"><a className="hire-button" href="#social-graphic-offer">CUSTOM SOCIAL GRAPHIC — $25 <span aria-hidden="true">↓</span></a><a className="hire-text-link" href="#selected-work">VIEW THE WORK <span aria-hidden="true">↓</span></a></div>
        <div className="hire-disciplines"><span>YOUTUBE THUMBNAILS</span><span>SOCIAL GRAPHICS</span><span>LAYOUT & DESIGN</span></div>
      </div>
      <figure className="hire-feature">
        <a href="/images/portfolio/congress-flips.webp" target="_blank" rel="noopener noreferrer" aria-label="View Congress Flips thumbnail at full size (opens in a new tab)"><img src="/images/portfolio/congress-flips.webp" width="1672" height="941" alt={projects[0].alt} fetchPriority="high"/></a>
        <figcaption><span>FEATURED THUMBNAIL CONCEPT</span><span>POLITICAL COMMENTARY / 16:9</span></figcaption>
      </figure>
    </section>

    <nav className="hire-section-nav" aria-label="Browse the creative portfolio"><span>EXPLORE THE WORK</span><a href="#social-graphic-offer">$25 graphic</a><a href="#selected-work">Thumbnails</a><a href="#social-design">Social graphics</a><a href="#creative-projects">Books & projects</a><a href="#design-services">Services</a></nav>

    <section id="social-graphic-offer" className="hire-fixed-offer" aria-labelledby="social-offer-title">
      <div className="hire-fixed-copy"><p className="hire-eyebrow">A SIMPLE PLACE TO START</p><h2 id="social-offer-title">Custom social graphic</h2><p className="hire-fixed-price">$25 <span>USD</span></p><p>One static graphic for your next promotion, announcement, or social post.</p><ul><li>One custom design in one agreed size</li><li>One round of revisions</li><li>A finished PNG or JPG ready to post</li></ul><p>Send your wording, preferred platform and size, colors, and any photos or logo you want used. I’ll confirm the brief and availability by email before you pay.</p><a className="hire-button" href={socialOfferEmail}>ASK ABOUT A $25 GRAPHIC <span aria-hidden="true">↗</span></a><p className="hire-fixed-note">Need extra sizes, several designs, or ongoing work? Email me for a separate quote.</p></div>
      <figure><img src="/images/portfolio/daybreak-cafe.webp" width="1448" height="1086" alt="Daybreak Café social graphic with iced coffee and a croissant, shown as an illustrative portfolio concept" loading="lazy" decoding="async"/><figcaption>Example of my social graphic work · AI-assisted portfolio concept for an illustrative brand.</figcaption></figure>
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

    <section id="social-design" className="hire-work hire-social" aria-labelledby="hire-social-title">
      <div className="hire-section-heading"><div><p className="hire-eyebrow">SOCIAL & CAMPAIGN DESIGN</p><h2 id="hire-social-title">Different brands.<br/>Different visual voices.</h2></div><p>From a quiet product moment<br/>to a high-energy promotion.</p></div>
      <p className="hire-concept-note">AI-assisted portfolio concepts for illustrative brands, created with ChatGPT image generation.</p>
      <div className="hire-projects">{socialProjects.map((project, index) => <article className="hire-project" key={project.slug}>
        <a className="hire-project-image hire-social-image" href={'/images/portfolio/' + project.slug + '.webp'} target="_blank" rel="noopener noreferrer" aria-label={'View ' + project.title + ' design at full size (opens in a new tab)'}><img src={'/images/portfolio/' + project.slug + '.webp'} width="1448" height="1086" alt={project.alt} loading="lazy" decoding="async"/><span className="hire-image-action">VIEW FULL SIZE ↗</span></a>
        <div className="hire-project-meta"><span>{String(index + 1).padStart(2, '0')} / {project.category}</span><span>CONCEPT</span></div>
        <h3>{project.title}</h3><p>{project.description}</p>
      </article>)}</div>
    </section>

    <section id="creative-projects" className="hire-owned-work" aria-labelledby="hire-owned-title">
      <div className="hire-section-heading"><div><p className="hire-eyebrow">ORIGINAL PROJECTS & PUBLICATIONS</p><h2 id="hire-owned-title">Ideas built into<br/>something you can explore.</h2></div><p>My own creative projects,<br/>from an online world to the printed page.</p></div>
      <div className="hire-owned-grid">
        <article className="hire-owned-card">
          <a className="hire-owned-visual hire-nomad-visual" href="/" aria-label="Explore the Norse Nomad website"><img src="https://d2ol7oe51mr4n9.cloudfront.net/user_3IpabtiOPfcjx9gYL2Q54XlaVQj/447dbc2d-c81b-4108-b948-2d51c9cff8ad.png" alt="Norse Nomad’s atmospheric Norse world artwork" loading="lazy" width="1440" height="810"/><span>NORSE NOMAD<small>MYTH · HISTORY · STORIES</small></span></a>
          <div className="hire-owned-body"><p className="hire-owned-status">LIVE WEBSITE / PERSONAL PROJECT</p><h3>Norse Nomad</h3><p>A creative home for Norse mythology, history, original fiction, digital products, and interactive experiences. A connected identity across content, imagery, and storytelling.</p><div className="hire-project-tags"><span>Visual identity</span><span>Content & storytelling</span><span>Interactive experiences</span></div><div className="hire-owned-links"><a href="/">EXPLORE THE WEBSITE →</a><a href="/viking-world">VISIT SKELDVIK →</a></div></div>
        </article>
        <article className="hire-owned-card">
          <a className="hire-owned-visual hire-oath-visual" href="https://www.drivethrurpg.com/en/product/589062/Oath--Thorn-Free-Playtest" target="_blank" rel="noopener noreferrer" aria-label="View Oath and Thorn free playtest on DriveThruRPG (opens in a new tab)"><span className="hire-oath-kicker">AN ORIGINAL TABLETOP RPG</span><strong>OATH <i>&</i> THORN</strong><span className="hire-oath-caption">A NORSE-INSPIRED WORLD OF ADVENTURE</span></a>
          <div className="hire-owned-body"><p className="hire-owned-status">FREE PLAYTEST / DRIVETHRURPG</p><h3>Oath &amp; Thorn</h3><p>An independent Norse-inspired tabletop roleplaying project, bringing together worldbuilding, game writing, visual direction, and publication layout.</p><div className="hire-project-tags"><span>Worldbuilding</span><span>Game writing</span><span>Publication design</span></div><div className="hire-owned-links"><a href="https://www.drivethrurpg.com/en/product/589062/Oath--Thorn-Free-Playtest" target="_blank" rel="noopener noreferrer">VIEW THE FREE PLAYTEST ↗</a></div></div>
        </article>
        <article className="hire-owned-card">
          <div className="hire-owned-visual hire-books-visual"><span>BOOKS BY ERIN JAMES CARNEY</span><strong>Love Like a Dog</strong><small>What Dogs Teach Us About Love</small><span className="hire-book-divider" aria-hidden="true"></span><strong>Before the Gods:<br/>There Was Love</strong></div>
          <div className="hire-owned-body"><p className="hire-owned-status">BOOKS / AMAZON EDITIONS</p><h3>Writing &amp; publishing</h3><p>Two personal book projects exploring love, companionship, and belief. Writing and developing a book calls for a different kind of storytelling: sustained ideas, a clear voice, and thoughtful presentation.</p><div className="hire-project-tags"><span>Authorship</span><span>Long-form storytelling</span><span>Publishing</span></div><div className="hire-book-links"><div><b>Love Like a Dog</b><a href="https://www.amazon.com/dp/B0HKK43559" target="_blank" rel="noopener noreferrer">Kindle ↗</a><a href="https://www.amazon.com/dp/B0HKC8Q6KS" target="_blank" rel="noopener noreferrer">Paperback ↗</a></div><div><b>Before the Gods: There Was Love</b><a href="https://www.amazon.com/dp/B0HKK2LG6V" target="_blank" rel="noopener noreferrer">Kindle ↗</a><a href="https://www.amazon.com/dp/B0HKK9P5FT" target="_blank" rel="noopener noreferrer">Paperback ↗</a></div></div></div>
        </article>
        <article className="hire-owned-card">
          <a className="hire-owned-visual hire-downloads-visual" href="/shop" aria-label="Explore Norse Nomad digital products"><img src="/images/elder-futhark-pack.webp" alt="Elder Futhark Reference and Practice Pack cover" loading="lazy" width="440" height="570"/><img src="https://payhip.com/cdn-cgi/image/format=auto,width=600/https://pe56d.s3.amazonaws.com/o_1k49orhakh8r1l8m1fi02se5511c.png" alt="Saga Storybuilder cover" loading="lazy" width="440" height="570"/></a>
          <div className="hire-owned-body"><p className="hire-owned-status">DIGITAL DOWNLOADS / NORSE NOMAD SHOP</p><h3>Guides, journals &amp; creative tools</h3><p>Rune reference and practice packs, mythology guides, a printable journal, and Saga Storybuilder. Educational and creative products that organize ideas into something useful.</p><div className="hire-project-tags"><span>Digital products</span><span>Page layout</span><span>Educational content</span></div><div className="hire-owned-links"><a href="/shop">BROWSE THE COLLECTION →</a></div></div>
        </article>
      </div>
    </section>

    <section id="design-services" className="hire-services" aria-labelledby="hire-services-title">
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
