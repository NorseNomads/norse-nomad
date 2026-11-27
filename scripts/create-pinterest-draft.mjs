import { freyjaCats } from '../src/freyja-cats.js';

const site = 'https://norsenomad.com';
const channels = {
  pinterest: '6b01437bece6dfde5f40e028',
  x: '6b08f7698541f09ecbbb1b93',
  instagram: '6b01489dece6dfde5f410e48',
};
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
  {
    "kind": "skeldvik",
    "path": "/viking-world",
    "article": {
      "title": "Enter Skeldvik",
      "summary": "A choice you make at the harbor can follow you into the next day in Skeldvik.",
      "cover": {
        "src": "/images/skeldvik/village.webp",
        "alt": "Illustration of the fictional Norse settlement of Skeldvik."
      }
    },
    "fallbackQuestion": "What would you do first in a village where nobody knows you?",
    "topicHashtags": [
      "#Skeldvik",
      "#InteractiveFiction"
    ]
  },
  {
    "kind": "joke",
    "path": "/story-hall",
    "article": {
      "title": "The Viking Village Meeting",
      "summary": "The village meeting was supposed to take five minutes. Then someone said, “Since we’re all here…”",
      "cover": {
        "src": "/images/skeldvik/village.webp",
        "alt": "Illustration of the fictional Norse settlement of Skeldvik."
      }
    },
    "fallbackQuestion": "What would be on your Viking village meeting agenda?",
    "topicHashtags": [
      "#VikingHumor",
      "#NorseHumor"
    ]
  },
  {
    "kind": "reel",
    "path": "https://www.instagram.com/reel/DgNeK4HhWNU/",
    "article": {
      "title": "Thor’s Wedding Disguise",
      "summary": "Thor disguised himself as Freyja to get his stolen hammer back. Watch how the wedding goes.",
      "cover": {
        "src": "https://buffer-updates-media-backfill-bucket.s3.amazonaws.com/6b0141d6f118206aa70c32a0/6b01489dece6dfde5f410e48/6b08567cf354b14d734b587b_thumbnail.jpg",
        "alt": "Cover frame from the Norse Nomad Reel about Thor’s wedding disguise."
      }
    },
    "fallbackQuestion": "What excuse would you have come up with for Thor?",
    "topicHashtags": [
      "#NorseMythology",
      "#Thor"
    ]
  },
  {
    "kind": "product",
    "path": "https://payhip.com/b/FfYPT",
    "article": {
      "title": "Elder Futhark Reference & Practice Pack",
      "summary": "Try reading and writing Elder Futhark with printable rune charts and practice pages.",
      "cover": {
        "src": "/images/elder-futhark-pack.webp",
        "alt": "Cover of the Norse Nomad Elder Futhark Reference & Practice Pack."
      }
    },
    "fallbackQuestion": "What word would you try writing in runes first?",
    "topicHashtags": [
      "#ElderFuthark",
      "#Runes"
    ]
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

async function postHistory(channelId) {
  const urls = new Set();
  const openings = new Set();
  let after = null;
  do {
    const { posts } = await buffer(`
      query PinterestHistory($input: PostsInput!) {
        posts(first: 50, after: ${JSON.stringify(after)}, input: $input) {
          edges { node { text metadata { ... on PinterestPostMetadata { url } } } }
          pageInfo { hasNextPage endCursor }
        }
      }
    `, { input: { organizationId, filter: { channelIds: [channelId], status: ['draft', 'needs_approval', 'scheduled', 'sending', 'sent', 'error'] } } });
    for (const { node } of posts.edges) {
      if (node.text) openings.add(node.text.split('\n\n')[0]);
      if (node.metadata?.url) urls.add(node.metadata.url);
    }
    if (!posts.pageInfo.hasNextPage) break;
    if (!posts.pageInfo.endCursor || posts.pageInfo.endCursor === after) {
      throw new Error('Buffer returned an invalid pagination cursor');
    }
    after = posts.pageInfo.endCursor;
  } while (true);
  return { urls, openings };
}

async function draftQuestion({ article, fallbackQuestion }) {
  const completion = await api('https://api.groq.com/openai/v1/chat/completions', process.env.GROQ_API_KEY, {
    model: 'openai/gpt-oss-20b',
    reasoning_effort: 'low',
    messages: [
      {
        role: 'system',
        content: 'Write one specific, open-ended social-media question someone can answer without reading the article. Use only the supplied summary and sample question as context. Invite a personal answer or imaginative choice. Keep it under 100 characters. Do not introduce names, facts, dates, claims or assumptions that are missing from the sample or summary. Return only the question on a single line, with no labels, links, hashtags or Markdown.',
      },
      { role: 'user', content: JSON.stringify({ summary: article.summary, sampleQuestion: fallbackQuestion }) },
    ],
  });
  const copy = completion.choices?.[0]?.message?.content?.trim();
  const question = copy && /^[^?\r\n#*]{1,99}\?$/.test(copy) && !/https?:/i.test(copy)
    ? copy
    : fallbackQuestion;
  return question;
}

const platform = process.env.PLATFORM || 'pinterest';
const category = process.env.CONTENT_TYPE || 'any';
const videoUrl = process.env.PUBLIC_VIDEO_URL?.trim();
const preview = process.argv.includes('--preview');
const channelId = channels[platform];
if (!channelId) throw new Error('Choose pinterest, x, or instagram.');
if (platform === 'instagram' && !videoUrl && !preview) {
  throw new Error('Instagram Reel drafts require a direct public MP4 URL.');
}
if (videoUrl && new URL(videoUrl).protocol !== 'https:') {
  throw new Error('The video URL must use HTTPS.');
}
if (!process.env.GROQ_API_KEY || (!preview && !process.env.BUFFER_API_KEY)) {
  throw new Error('Set GROQ_API_KEY and, for drafts, BUFFER_API_KEY in GitHub Actions secrets.');
}
const history = preview ? { urls: new Set(), openings: new Set() } : await postHistory(channelId);
const candidate = articles.find(({ path, kind = 'article', article }) =>
  (category === 'any' || category === kind) &&
  !history.urls.has(new URL(path, site).href) &&
  !history.openings.has(article.summary)
);
if (!candidate) {
  console.log('No unused approved content matches this channel and category.');
  process.exit(0);
}
const { article, path, credit, topicHashtags } = candidate;
const url = new URL(path, site).href;
const imageUrl = new URL(article.cover.src, site).href;
const question = await draftQuestion(candidate);
const hashtags = ['#VIKING', ...topicHashtags].join(' ');
const caption = (readerQuestion) => [
  article.summary, readerQuestion, platform === 'x' ? url : null, credit, hashtags,
].filter(Boolean).join('\n\n');
let text = caption(question);

if (platform === 'x') {
  const count = value => [...value.replace(/https:\/\/[^\s]+/g, 'x'.repeat(23))]
    .reduce((total, char) => total + (char.codePointAt(0) > 0x10ff ? 2 : 1), 0);
  if (count(text) > 280) text = caption(candidate.fallbackQuestion);
  if (count(text) > 280) throw new Error('The X caption exceeds 280 characters.');
}

const assets = videoUrl
  ? [{ video: { url: videoUrl } }]
  : [{ image: { url: imageUrl, metadata: { altText: article.cover.alt } } }];
if (preview) {
  console.log(JSON.stringify({
    platform, kind: candidate.kind ?? 'article', title: article.title, url, text,
    assets: platform === 'instagram' && !videoUrl ? [] : assets,
  }, null, 2));
  process.exit(0);
}

const metadata = {
  pinterest: { pinterest: { title: article.title, url, boardServiceId } },
  instagram: { instagram: { type: 'reel', shouldShareToFeed: true } },
}[platform];
const { createPost } = await buffer(
  'mutation SocialDraft($input: CreatePostInput!) {' +
  ' createPost(input: $input) { ... on PostActionSuccess { post { id status } } ... on MutationError { message } } }',
  { input: {
    channelId, text, aiAssisted: true, needsApproval: false, mode: 'addToQueue',
    schedulingType: 'automatic', saveToDraft: true, assets, metadata,
  } },
);
if (createPost.post?.status !== 'draft') {
  throw new Error(createPost.message ?? 'Buffer did not confirm draft status');
}
console.log('Created ' + platform + ' Buffer draft ' + createPost.post.id + ' for ' + url);
