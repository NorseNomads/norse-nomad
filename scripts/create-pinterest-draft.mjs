import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { createHash } from 'node:crypto';
import { mkdtemp, readFile, realpath, rm, stat, writeFile } from 'node:fs/promises';
import { basename, extname, join, sep } from 'node:path';
import { freyjaCats } from '../src/freyja-cats.js';

const execFileAsync = promisify(execFile);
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

async function uploadMedia(file, resource, publicId) {
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;
  if (!apiKey || !apiSecret) {
    throw new Error('Add CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET to GitHub Actions secrets.');
  }
  const signed = {
    overwrite: 'false',
    public_id: publicId,
    timestamp: String(Math.floor(Date.now() / 1000)),
  };
  const signature = createHash('sha256').update(
    Object.entries(signed).sort(([a], [b]) => a.localeCompare(b))
      .map(([key, value]) => key + '=' + value).join('&') + apiSecret,
  ).digest('hex');

  const form = new FormData();
  if (typeof file === 'string') form.append('file', file);
  else form.append('file', file.blob, file.name);
  for (const [key, value] of Object.entries(signed)) form.append(key, value);
  form.append('api_key', apiKey);
  form.append('signature', signature);
  const response = await fetch('https://api.cloudinary.com/v1_1/caocn8zj/' + resource + '/upload', {
    method: 'POST',
    body: form,
    signal: AbortSignal.timeout(90_000),
  });
  if (!response.ok) throw new Error('Cloudinary ' + resource + ' upload returned HTTP ' + response.status);
  const result = await response.json();
  const url = new URL(result.secure_url);
  if (url.protocol !== 'https:' || url.hostname !== 'res.cloudinary.com' ||
      !url.pathname.startsWith('/caocn8zj/' + resource + '/upload/')) {
    throw new Error('Cloudinary did not return a public delivery URL for the ' + resource);
  }
  return url.href;
}

async function uploadFinishedFile(path, resource) {
  const root = await realpath('.');
  const file = await realpath(path);
  if (!file.startsWith(root + sep) || !(await stat(file)).isFile()) {
    throw new Error('Select a finished media file inside the workflow workspace.');
  }
  const extension = extname(file).toLowerCase();
  const mime = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
    '.webp': 'image/webp', '.mp4': 'video/mp4' }[extension];
  if (!mime?.startsWith(resource + '/')) throw new Error('The finished file does not match the required media type.');
  const bytes = await readFile(file);
  const digest = createHash('sha256').update(bytes).digest('hex').slice(0, 24);
  return uploadMedia({ name: basename(file), blob: new Blob([bytes], { type: mime }) },
    resource, 'norse-nomad-social/' + digest);
}

if (process.argv.includes('--verify-cloudinary')) {
  const sampleImage = 'https://res.cloudinary.com/caocn8zj/image/upload/v1795751793/Viking-Village-Meeting-Still.png';
  const sampleVideo = 'https://res.cloudinary.com/caocn8zj/video/upload/v1795751759/Viking-Village-Meeting-Reel.mp4';
  for (const [source, resource] of [[sampleImage, 'image'], [sampleVideo, 'video']]) {
    const url = await uploadMedia(source, resource, 'norse-nomad-social/verification-' + resource);
    const response = await fetch(url, { method: 'HEAD', signal: AbortSignal.timeout(20_000) });
    if (!response.ok || !response.headers.get('content-type')?.startsWith(resource + '/')) {
      throw new Error('The Cloudinary ' + resource + ' delivery URL failed verification.');
    }
    console.log('Verified signed ' + resource + ' upload and public delivery.');
  }
  process.exit(0);
}

async function createSocialDraft({ platform, channelId, title, url, text, assets }) {
  const metadata = {
    pinterest: { pinterest: { title, url, boardServiceId } },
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
  return createPost.post.id;
}

async function testBufferDrafts(media) {
  const opening = 'TEST ONLY: Longship media check. Do not publish.';
  const text = opening + '\n\nWhat would you say if someone brought a longship home from the market?\n\n#VIKING #VikingHumor';
  const title = 'TEST ONLY: Longship media check';
  const url = site;
  const altText = 'Illustrated longship on wooden rollers beside a village house. The joke reads “One thing from the market” and “It is one thing.”';
  for (const platform of ['x', 'pinterest', 'instagram']) {
    const channelId = channels[platform];
    const history = await postHistory(channelId);
    if (history.openings.has(opening)) {
      console.log('Existing TEST ONLY draft for ' + platform + ' was skipped.');
      continue;
    }
    const assets = platform === 'instagram'
      ? [{ video: { url: media.video } }]
      : [{ image: { url: media.image, metadata: { altText } } }];
    const id = await createSocialDraft({ platform, channelId, title, url, text, assets });
    console.log('Created TEST ONLY ' + platform + ' draft: ' + id);
  }
}

async function renderJokeMedia(source, setup = '“ONE THING FROM THE MARKET.”', punch = '“IT IS ONE THING.”') {
  const response = await fetch(source, { signal: AbortSignal.timeout(30_000) });
  if (!response.ok || !response.headers.get('content-type')?.startsWith('image/')) {
    throw new Error('The test picture could not be downloaded.');
  }
  const directory = await mkdtemp(join(process.cwd(), '.norse-media-'));
  try {
    const input = join(directory, 'artwork');
    const still = join(directory, 'joke-still.png');
    const reel = join(directory, 'joke-reel.mp4');
    await writeFile(input, new Uint8Array(await response.arrayBuffer()));
    await writeFile(join(directory, 'setup.txt'), setup);
    await writeFile(join(directory, 'punch.txt'), punch);

    const ffmpeg = (args) => execFileAsync('ffmpeg', ['-nostdin', '-v', 'error', ...args], { cwd: directory });
    const card = (name, fontSize, top, timing = '') => (
      'drawtext=font=DejaVu Sans Bold:textfile=' + name + '.txt:fontsize=' + fontSize +
      ':fontcolor=white:x=(w-tw)/2:y=' + top + ':box=1:boxcolor=0x0b1323@0.85:boxborderw=20' + timing
    );
    await ffmpeg(['-i', input, '-vf',
      'scale=1080:1620:force_original_aspect_ratio=increase,crop=1080:1620,setsar=1,' +
      card('setup', 47, 98) + ',' + card('punch', 58, 1418),
      '-frames:v', '1', '-update', '1', still]);
    const reelFilter =
      'scale=1080:1620:force_original_aspect_ratio=increase,crop=1080:1620,' +
      'pad=1080:1920:0:150:0x0b1323,setsar=1,' +
      "drawbox=x=0:y=0:w=iw:h=ih:color=0x0b1323:t=fill:enable='lt(t,2.2)'," +
      card('setup', 47, 293) + ',' + card('punch', 58, 1470, ":enable='gte(t,2.6)'");
    await ffmpeg(['-loop', '1', '-framerate', '30', '-i', input, '-vf', reelFilter,
      '-t', '8', '-an', '-c:v', 'libx264', '-preset', 'fast', '-crf', '21',
      '-pix_fmt', 'yuv420p', '-movflags', '+faststart', reel]);

    const media = {};
    for (const [file, resource] of [[still, 'image'], [reel, 'video']]) {
      const url = await uploadFinishedFile(file, resource);
      const delivery = await fetch(url, { method: 'HEAD', signal: AbortSignal.timeout(20_000) });
      if (!delivery.ok || !delivery.headers.get('content-type')?.startsWith(resource + '/')) {
        throw new Error('The finished ' + resource + ' could not be fetched from Cloudinary.');
      }
      media[resource] = url;
      console.log('Finished ' + resource + ' for review: ' + url);
    }
    return media;
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
}

const longshipPrompt = [
  "Create a portrait 2:3 cinematic editorial illustration for an original deadpan Viking comedy. The joke must read in one glance without text: an adult villager was allowed to buy one thing at the market and has hauled home a full-size longship.",
  "Place the tiny timber house and its doorway on the left. At the doorway an adult woman folds her arms, looking straight at the shopper with a dry, unimpressed stare. The sheepish shopper holds an almost empty coin purse and gestures toward his purchase. Show both faces clearly and make their eye lines meet.",
  "The enormous clinker-built timber longship occupies the middle and right of the scene, beached on wooden rollers across the dry village lane, towering over the house. A carved animal prow, one striped wool sail and a continuous row of round shields make its size and identity obvious. Show land beneath the ship so it cannot read as a normal harbor scene. Keep the ship, both faces, and coin purse within the central 75 percent of the frame for vertical cropping.",
  "Use a low, wide three-quarter view from the lane so the ship feels plainly too big. Render realistic wood grain, woven wool, weathered leather and damp ground. Give faces enough warm doorway light to read at phone size. Use midnight blue and silver daylight with a small amber contrast. Keep the mood dry and playful.",
  "Leave uncluttered dark areas near the top and bottom for captions to be added later. Keep important objects out of those areas. No letters, text, captions, logos, watermarks, borders, horned helmets, fantasy armor, crowds blocking the faces, exaggeration that makes the faces grotesque, or modern objects."
].join('\n\n');

async function generateJokeImage(prompt, name, model = 'flux-2-klein-9b', reference) {
  if (!['flux-2-klein-9b', 'flux-2-dev'].includes(model)) throw new Error('Unknown image model.');
  const account = process.env.CLOUDFLARE_ACCOUNT_ID?.trim();
  const token = process.env.CLOUDFLARE_AI_TOKEN?.trim();
  if (!/^[a-f0-9]{32}$/i.test(account ?? '') || !token) {
    throw new Error('Set CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_AI_TOKEN before generating an image.');
  }
  const form = new FormData();
  form.set('prompt', prompt);
  if (reference) form.set('input_image_0', reference, 'reference.png');
  form.set('width', '768');
  form.set('height', '1152');
  form.set('seed', '21847');
  if (model === 'flux-2-dev') form.set('steps', '25');
  const response = await fetch(
    'https://api.cloudflare.com/client/v4/accounts/' + account + '/ai/run/@cf/black-forest-labs/' + model,
    { method: 'POST', headers: { Authorization: 'Bearer ' + token }, body: form,
      signal: AbortSignal.timeout(90_000) },
  );
  if (!response.ok) throw new Error('Cloudflare image generation returned HTTP ' + response.status);
  let bytes;
  if (response.headers.get('content-type')?.startsWith('image/')) {
    bytes = Buffer.from(await response.arrayBuffer());
  } else {
    const data = await response.json();
    if (!data.result?.image) throw new Error('Cloudflare did not return an image.');
    bytes = Buffer.from(data.result.image, 'base64');
  }
  const isJpeg = bytes.length > 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  const isPng = bytes.subarray(0, 8).toString('hex') === '89504e470d0a1a0a';
  if (!isJpeg && !isPng) throw new Error('Cloudflare did not return a JPEG or PNG picture.');
  const extension = isPng ? 'png' : 'jpg';
  const type = isPng ? 'image/png' : 'image/jpeg';
  const digest = createHash('sha256').update(bytes).digest('hex').slice(0, 24);
  const url = await uploadMedia(
    { name: name + '.' + extension, blob: new Blob([bytes], { type }) },
    'image', 'norse-nomad-social/' + name + '-' + digest,
  );
  const delivery = await fetch(url, { method: 'HEAD', signal: AbortSignal.timeout(20_000) });
  if (!delivery.ok || !delivery.headers.get('content-type')?.startsWith('image/')) {
    throw new Error('The generated picture could not be fetched from Cloudinary.');
  }
  console.log('Generated picture for review: ' + url);
  return url;
}

if (process.argv.includes('--generate-image-test')) {
  if (process.argv.includes('--test-buffer-drafts') && !process.env.BUFFER_API_KEY) {
    throw new Error('Add BUFFER_API_KEY to run the Buffer draft test.');
  }
  const source = process.env.RENDER_TEST_SOURCE || await generateJokeImage(longshipPrompt, 'longship-test');
  const media = await renderJokeMedia(source);
  if (process.argv.includes('--test-buffer-drafts')) await testBufferDrafts(media);
  process.exit(0);
}

const jobInterviewReactionPrompt = [
  "Edit image 0, the supplied panel from a historical graphic novel. Preserve the exact characters, costume layers and materials, painterly rendering, composition, set, lighting, and color palette. Keep the same man, including his face, beard, hair, brooch, and all the visible layers of his Viking clothing. Keep the interviewer and the rest of the frame as they are.",
  "Change one thing: the candidate glances toward the right edge of the panel as though checking the exit. His body stays seated and in the same pose. Turn his eyes and nose a little toward the right side of the picture while preserving his expression and facial structure. No new text, graphic elements, clothing, or props."
].join('\n\n');

async function loadInterviewReference(value) {
  const prefix = '/caocn8zj/image/upload/';
  if (!value) throw new Error('Paste the original picture’s Cloudinary URL into Reference image URL.');
  const url = new URL(value);
  if (url.origin !== 'https://res.cloudinary.com' || url.username || url.password ||
      !url.pathname.startsWith(prefix) || !/\.(?:jpe?g|png|webp)$/i.test(url.pathname)) {
    throw new Error('Use the direct PNG, JPEG, or WebP link from the Norse Nomad Cloudinary account.');
  }
  url.pathname = prefix + 'c_limit,w_480,h_480,f_png/' +
    url.pathname.slice(prefix.length).replace(/\.[^.\/]+$/, '.png');
  url.search = '';
  url.hash = '';
  const response = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(20_000) });
  if (!response.ok || response.headers.get('content-type')?.split(';')[0] !== 'image/png') {
    throw new Error('Cloudinary could not load the reference picture. Check the original delivery link.');
  }
  return response.blob();
}

if (process.argv.includes('--job-interview-preview')) {
  const model = process.env.IMAGE_MODEL || 'flux-2-klein-9b';
  const reference = await loadInterviewReference(process.env.REFERENCE_IMAGE_URL?.trim());
  await generateJokeImage(jobInterviewReactionPrompt, 'job-interview-reference-' + model, model, reference);
  process.exit(0);
}

const bouquetPrompt = "Photorealistic frame from a live-action historical comedy, portrait 2:3. One adult Norse villager stands in an open timber doorway at blue hour, holding a large flowering shrub he has just pulled out of the ground. Pink flowers at chest height, leafy branches in both arms, and one big dark root ball hanging below his hands with exposed roots and loose dirt. The root ball and dirt are the visual punchline. Soil has fallen on the clean boards just inside the door.\n\nCamera is inside the house, at the eye level of the person he is looking at. A medium full shot from head to shins makes his face, hands, flowers, and roots clear on a phone. His shoulders are slightly hunched from the weight. He holds a tiny, awkward smile with one brow raised, as if waiting for a reaction. The doorway frames him; his face is above the blossoms and his fingers grip the stems naturally.\n\nRestrained naturalism: individual strands of hair and beard, imperfect skin, rough dark-blue woven wool, weathered oak boards, wilting leaves, and damp earth. Soft amber doorway light reveals his expression and the roots; muted blue dusk outside. Low saturation, believable shadows, subtle film grain. Keep the top and lower edge clear for later captions. No text, logos, borders, cartoon outlines, painted finish, glossy CGI, helmets, weapons, flowerpot, or extra people.";

if (process.argv.includes('--compare-bouquet-art')) {
  for (const model of ['flux-2-klein-9b', 'flux-2-dev']) {
    const url = await generateJokeImage(bouquetPrompt, 'bouquet-' + model, model);
    console.log('Quality comparison ' + model + ': ' + url);
  }
  process.exit(0);
}

if (process.argv.includes('--bouquet-preview')) {
  const model = process.env.IMAGE_MODEL || 'flux-2-klein-9b';
  const source = await generateJokeImage(bouquetPrompt, 'viking-bouquet-' + model, model);
  await renderJokeMedia(source, '“I SAID BRING FLOWERS.”', '“I PANICKED.”');
  process.exit(0);
}

const platform = process.env.PLATFORM || 'pinterest';
const category = process.env.CONTENT_TYPE || 'any';
const publicVideo = process.env.PUBLIC_VIDEO_URL?.trim();
const videoFile = process.env.VIDEO_FILE?.trim();
const imageFile = process.env.IMAGE_FILE?.trim();
const imageAlt = process.env.IMAGE_ALT?.trim();
if ([publicVideo, videoFile, imageFile].filter(Boolean).length > 1) {
  throw new Error('Choose only one media override.');
}
if (imageFile && !imageAlt) throw new Error('Provide alt text for the uploaded image.');
const preview = process.argv.includes('--preview');
const channelId = channels[platform];
if (!channelId) throw new Error('Choose pinterest, x, or instagram.');
if (platform === 'instagram' && !publicVideo && !videoFile && !preview) {
  throw new Error('Instagram Reel drafts require a direct public MP4 URL.');
}
if (publicVideo && new URL(publicVideo).protocol !== 'https:') {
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

const videoUrl = !preview && videoFile ? await uploadFinishedFile(videoFile, 'video') : publicVideo;
const finalImageUrl = !preview && imageFile ? await uploadFinishedFile(imageFile, 'image') : imageUrl;
const assets = videoUrl
  ? [{ video: { url: videoUrl } }]
  : [{ image: { url: finalImageUrl, metadata: { altText: imageAlt || article.cover.alt } } }];
if (preview) {
  console.log(JSON.stringify({
    platform, kind: candidate.kind ?? 'article', title: article.title, url, text,
    assets: videoFile || imageFile || (platform === 'instagram' && !videoUrl) ? [] : assets,
    pendingUpload: videoFile || imageFile || undefined,
  }, null, 2));
  process.exit(0);
}

const draftId = await createSocialDraft({ platform, channelId, title: article.title, url, text, assets });
console.log('Created ' + platform + ' Buffer draft ' + draftId + ' for ' + url);
