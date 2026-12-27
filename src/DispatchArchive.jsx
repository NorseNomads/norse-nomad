import React from 'react';
import { issues } from './dispatch-issues.js';
import './dispatch-archive.css';

const issueDate = new Intl.DateTimeFormat('en-US', {
  month: 'long', day: 'numeric', year: 'numeric', timeZone: 'America/New_York'
});
function DateLine({ issue }) {
  return <div className="rd-byline"><span>{issue.section}</span>
    <time dateTime={issue.date}>{issueDate.format(new Date(issue.date))}</time>
  </div>;
}
export function DispatchArchive({ signup }) {
  const banner = issues.at(-1).blocks.find(block => block.type === 'image').image;
  return <main className="rd-archive">
    <header className="rd-masthead"><h1><img {...banner} alt="The Raven’s Dispatch by Norse Nomad" fetchPriority="high"/></h1></header>
    <div className="rd-list">
      <div className="rd-intro">
        <div><p>Letters from Erin James Carney</p><h2>All issues</h2></div>
        <div className="rd-tools">{signup && <a href="#subscribe">Subscribe free</a>}<a href="/newsletter/feed.xml">RSS feed →</a></div>
      </div>
      {issues.map(issue => {
        const picture = issue.blocks.find(block => block.type === 'image').image;
        return <a href={issue.path} key={issue.path} className="rd-preview">
          <div className="rd-preview-art"><img {...picture} alt="" loading="lazy"/></div>
          <div className="rd-preview-summary">
            <DateLine issue={issue}/>
            <h3>{issue.title}</h3><p>{issue.description}</p>
            <span className="rd-more">Read issue →</span>
          </div>
        </a>;
      })}
      {signup}
      <nav className="rd-tools rd-bottom" aria-label="Beyond the archive">
        <a href="/lost-magic">The Lost Magic of the North →</a><a href="/blog">Read the Journal →</a>
      </nav>
    </div>
  </main>;
}

function Inline({ runs }) {
  return runs.map((run, i) => {
    if (typeof run === 'string') return run;
    const content = <Inline runs={run.children}/>;
    if (run.type === 'a') return <a key={i} href={run.href}>{content}</a>;
    if (run.type === 'em') return <em key={i}>{content}</em>;
    if (run.type === 'strong') return <strong key={i}>{content}</strong>;
    return null;
  });
}
export function DispatchIssue({ issue }) {
  const index = issues.indexOf(issue);
  return <main className="rd-archive">
    <article className="rd-issue">
      <a href="/newsletter" className="rd-back">← The Raven’s Dispatch</a>
      <header><DateLine issue={issue}/><h1>{issue.title}</h1><p>{issue.description}</p></header>
      <section className="rd-story" aria-label="Original edition">
        {issue.blocks.map((block,i) => {
          if (block.type === 'image') return <figure key={i}><img {...block.image} loading={i===0?'eager':'lazy'}/></figure>;
          if (block.type === 'h2') return <h2 key={i}><Inline runs={block.children}/></h2>;
          return <p key={i}><Inline runs={block.children}/></p>;
        })}
      </section>
      <nav className="rd-issue-links" aria-label="More issues">
        {index+1<issues.length && <a href={issues[index+1].path}><span>← Older issue</span>{issues[index+1].title}</a>}
        {index>0 && <a href={issues[index-1].path}><span>Newer issue →</span>{issues[index-1].title}</a>}
      </nav>
      <a href="/newsletter" className="rd-back">Browse all issues →</a>
    </article>
  </main>;
}
