import { freyjaCats } from '../src/freyja-cats.js';

const site = 'https://norsenomad.com';
const channelId = '6b01437bece6dfde5f40e028';
const organizationId = '6b0141d6f118206aa70c32a0';
const boardServiceId = '228346712295966980';
const articles = [
  {
    path: '/blog/' + freyjaCats.slug,
    article: freyjaCats,
    credit: 'Illustration by Ludwig Pietsch, reproduced in 1874.',
    fallbackQuestion: 'What would you name the two cats?',
    topicHashtags: ['#NorseMythology', '#Freyja'],
  },
  {
    path: '/runes/how-runic-inscriptions-work',
    article: {
      title: 'How Runic Inscriptions Work',
      summary: 'One weathered stroke can change how a rune is read. See how researchers work from a carving to a translation.',
      cover: {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/R%C3%B6kstenen%2C_%C3%96sterg%C3%B6tland_%28Montelius_1877_s358_fig415%29.jpg/960px-R%C3%B6kstenen%2C_%C3%96sterg%C3%B6tland_%28Montelius_1877_s358_fig415%29.jpg',
        alt: 'A black-and-white woodcut of the Rök runestone covered in rows of carved runes.',
      },
    },
    credit: 'Rök runestone woodcut from Oscar Montelius, 1877. Public domain via Wikimedia Commons.',
    fallbackQuestion: 'If you could carve one message for someone to find centuries from now, what would it say?',
    topicHashtags: ['#Runes', '#Runestones'],
  },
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

async function describePin({ article, credit, fallbackQuestion, topicHashtags }) {
  const completion = await api('https://api.groq.com/openai/v1/chat/completions', process.env.GROQ_API_KEY, {
    model: 'openai/gpt-oss-20b',
    reasoning_effort: 'low',
    messages: [
      {
        role: 'system',
        content: 'Write one specific, open-ended Pinterest question someone can answer without reading the article. Use only the supplied summary and sample question as context. Invite a personal answer or imaginative choice. Keep it under 100 characters. Do not introduce names, facts, dates, claims or assumptions that are missing from the sample or summary. Return only the question on a single line, with no labels, links, hashtags or Markdown.',
      },
      { role: 'user', content: JSON.stringify({ summary: article.summary, sampleQuestion: fallbackQuestion }) },
    ],
  });
  const copy = completion.choices?.[0]?.message?.content?.trim();
  const question = copy && /^[^?\r\n#*]{1,99}\?$/.test(copy) && !/https?:/i.test(copy)
    ? copy
    : fallbackQuestion;
  return [article.summary, question, credit, ['#VIKING', ...topicHashtags].join(' ')].join('\n\n');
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
const candidate = articles.find(({ path }) => !used.has(site + path));

if (!candidate) {
  console.log('No approved article is missing a Buffer Pin.');
} else {
  const { article, path } = candidate;
  const url = site + path;
  const imageUrl = new URL(article.cover.src, site).href;
  const text = await describePin(candidate);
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
