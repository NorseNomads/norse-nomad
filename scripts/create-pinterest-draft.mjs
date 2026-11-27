import { freyjaCats } from '../src/freyja-cats.js';

const site = 'https://norsenomad.com';
const channelId = '6b01437bece6dfde5f40e028';
const organizationId = '6b0141d6f118206aa70c32a0';
const boardServiceId = '228346712295966980';
const articles = [
  { article: freyjaCats, credit: 'Illustration by Ludwig Pietsch, reproduced in 1874.' },
];

async function api(url, key, body) {
  const response = await fetch(url, {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(30_000),
  });
  if (!response.ok) throw new Error(new URL(url).hostname + ' returned HTTP ' + response.status);
  return response.json();
}

async function buffer(query, variables) {
  const result = await api('https://api.buffer.com', process.env.BUFFER_API_KEY, { query, variables });
  if (result.errors?.length) throw new Error(result.errors[0].message);
  return result.data;
}

async function sharedUrls() {
  const urls = new Set();
  let after = null;
  do {
    const { posts } = await buffer(`
      query PinterestHistory($input: PostsInput!) {
        posts(first: 50, after: ${JSON.stringify(after)}, input: $input) {
          edges { node { metadata { ... on PinterestPostMetadata { url } } } }
          pageInfo { hasNextPage endCursor }
        }
      }
    `, { input: { organizationId, filter: { channelIds: [channelId], status: ['draft', 'needs_approval', 'scheduled', 'sending', 'sent', 'error'] } } });
    for (const { node } of posts.edges) {
      if (node.metadata?.url) urls.add(node.metadata.url);
    }
    if (!posts.pageInfo.hasNextPage) break;
    if (!posts.pageInfo.endCursor || posts.pageInfo.endCursor === after) {
      throw new Error('Buffer returned an invalid pagination cursor');
    }
    after = posts.pageInfo.endCursor;
  } while (true);
  return urls;
}

async function describePin(article, credit) {
  const completion = await api('https://api.groq.com/openai/v1/chat/completions', process.env.GROQ_API_KEY, {
    model: 'openai/gpt-oss-20b',
    reasoning_effort: 'low',
    messages: [
      { role: 'system', content: 'Write a Pinterest caption in plain language using only the supplied title and summary. Return exactly three lines: a brief teaser that gives a specific reason to read the article, one open-ended question readers can answer without reading the article, and exactly two relevant hashtags separated by spaces, excluding #VIKING. Use at most 300 characters total. No labels, URLs, Markdown or generic hype.' },
      { role: 'user', content: JSON.stringify({ title: article.title, summary: article.summary }) },
    ],
  });
  const copy = completion.choices?.[0]?.message?.content?.trim();
  const lines = copy?.split(/\r?\n/).map(line => line.trim()).filter(Boolean) ?? [];
  const [teaser, question, hashtags] = lines;
  const hashtagPattern = /^(?:#[\p{L}\p{N}_]+) #[\p{L}\p{N}_]+$/u;
  const tags = new Set(hashtags?.toLowerCase().split(' '));
  if (
    lines.length !== 3 ||
    copy.length > 300 ||
    /https?:\/\//i.test(copy) ||
    /[?#]/.test(teaser) ||
    question.indexOf('?') !== question.length - 1 ||
    question.length < 2 ||
    !hashtagPattern.test(hashtags) ||
    tags.size !== 2 ||
    tags.has('#viking')
  ) {
    throw new Error('Groq did not return a teaser, one question, and two unique topic hashtags');
  }
  return [teaser, question, credit, '#VIKING ' + hashtags].join('\n\n');
}

const preview = process.argv.includes('--preview');
if (!process.env.GROQ_API_KEY || (!preview && !process.env.BUFFER_API_KEY)) {
  throw new Error('Set GROQ_API_KEY and, for draft creation, BUFFER_API_KEY in GitHub Actions secrets.');
}

const used = preview ? new Set() : await sharedUrls();
if (process.argv.includes('--check-existing')) {
  if (!used.has(site + '/blog/' + freyjaCats.slug)) {
    throw new Error('Buffer did not return the existing Freyja Pin');
  }
  console.log('Confirmed the existing Freyja Pin in Buffer.');
  process.exit(0);
}
const candidate = articles.find(({ article }) => !used.has(site + '/blog/' + article.slug));

if (!candidate) {
  console.log('No approved article is missing a Buffer Pin.');
} else {
  const { article, credit } = candidate;
  const url = site + '/blog/' + article.slug;
  const imageUrl = new URL(article.cover.src, site).href;
  const text = await describePin(article, credit);
  if (preview) {
    console.log(JSON.stringify({ title: article.title, url, imageUrl, altText: article.cover.alt, text }, null, 2));
  } else {
    const { createPost } = await buffer(`
      mutation PinterestDraft($input: CreatePostInput!) {
        createPost(input: $input) {
          ... on PostActionSuccess { post { id status } }
          ... on MutationError { message }
        }
      }
    `, {
      input: {
        channelId,
        text,
        aiAssisted: true,
        needsApproval: false,
        mode: 'addToQueue',
        schedulingType: 'automatic',
        saveToDraft: true,
        assets: [{ image: { url: imageUrl, metadata: { altText: article.cover.alt } } }],
        metadata: { pinterest: { title: article.title, url, boardServiceId } },
      },
    });
    if (createPost.post?.status !== 'draft') {
      throw new Error(createPost.message ?? 'Buffer did not confirm draft status');
    }
    console.log('Created Buffer draft ' + createPost.post.id + ' for ' + url);
  }
}
