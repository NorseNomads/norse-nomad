// The First Seven Days of Skeldvik. Fictional story quests, not historical claims.
// Pure data and selectors: safe to load when the visitor has no saved game.
export const WEEK_STORY = [
  {
    day: 1, title: 'A Place at the Hearth', npc: 'Sigrid', role: 'Village elder',
    site: 'hall', action: 'talk', goal: 'Speak to the elder in the Great Hall.',
    scene: 'Sigrid watches you across the hearth. "A name is easy to give," she says. "A place is something you earn." Beyond the door, a child coughs in a house without enough firewood.',
    question: 'Sigrid asks what sort of neighbor you intend to be.',
    choices: [
      {id:'share',label:'Put food on the common table',delta:{food:-2,morale:6},
        result:'Sigrid gives you the nearest seat at the fire. By morning, everyone knows your name.'},
      {id:'stores',label:'Count the stores before making promises',delta:{wood:2,morale:-2},
        result:'The stores are kept orderly. Sigrid nods, though she leaves a place at the table empty.'}
    ]
  },
  {
    day: 2, title: 'The Roof That Leaks', npc: 'Torsten', role: 'Carpenter',
    site: 'forest', action: 'wood', goal: 'Gather timber in Pinewood.',
    scene: 'Torsten has been patching Runa’s roof with driftwood. Her little boy sleeps beneath a sailcloth. "I can fix it properly," he says, looking at the timber piled by your feet, "but the village needs that wood too."',
    question: 'A roof tonight, or reserves for what comes next?',
    choices: [
      {id:'roof',label:'Give Torsten timber for the roof',delta:{wood:-3,morale:7},
        result:'A dry roof before dusk. Runa says nothing, but the bowl she leaves outside your door is full.'},
      {id:'stock',label:'Keep the timber for the settlement',delta:{wood:2,morale:-3},
        result:'The stockpile grows. Torsten stays out late making the best repair he can with scraps.'}
    ]
  },
  {
    day: 3, title: 'The Empty Nets', npc: 'Yrsa', role: 'Fisher',
    site: 'shore', action: 'fish', goal: 'Fish from the North Shore.',
    scene: 'Yrsa draws her boat in alone. A neighboring family has had no catch for two days. "Give them fish and we may go hungry later," she warns. She does not tell you which answer she wants.',
    question: 'What becomes of today’s catch?',
    choices: [
      {id:'families',label:'Send fish to the hungry families',delta:{food:-3,morale:8},
        result:'The children eat. Yrsa watches the lamps come on in three houses that had been dark.'},
      {id:'preserve',label:'Keep a larger portion for lean days',delta:{food:2,morale:-3},
        result:'The smoke racks fill. From the shore you hear a hungry child asking for supper.'}
    ]
  },
  {
    day: 4, title: 'What the Storm Exposed', npc: 'Leif', role: 'Lookout',
    site: 'quarry', action: 'stone', goal: 'Gather stone from Stone Ridge.',
    scene: 'After the storm, Leif finds a section of harbor wall torn open. Behind it lies older masonry, cut too cleanly to match the village. He refuses to touch the black seam in the stone.',
    question: 'Leif wants to know where the first repairs should go.',
    choices: [
      {id:'harbor',label:'Repair the harbor wall',delta:{stone:-3,morale:6},
        result:'The wall stands again. Leif quietly keeps one strange stone aside for you.'},
      {id:'beacon',label:'Set a warning beacon above the shore',delta:{wood:-2,morale:3},
        result:'The beacon burns through the night. Far out in the fjord, a light answers it once.'}
    ]
  },
  {
    day: 5, title: 'Three Strokes in Stone', npc: 'Edda', role: 'Rune scholar',
    site: 'stone', action: 'inscription', goal: 'Inspect the Standing Stone. A mark found earlier also counts.',
    scene: 'Edda kneels beside three strokes carved beneath the moss. "This is not one of the runes I taught you," she whispers. "Someone wanted it remembered, and someone else tried to erase it."',
    question: 'Do you let the rest of Skeldvik hear what she found?',
    choices: [
      {id:'reveal',label:'Tell the village about the mark',delta:{morale:4},
        result:'People gather around the carving. Some are afraid. More are curious. Edda begins a careful record.'},
      {id:'quiet',label:'Keep the discovery between you and Edda',delta:{stone:2,morale:-2},
        result:'Edda covers the mark with moss. You leave with a rubbing and an uneasy silence.'}
    ]
  },
  {
    day: 6, title: 'The Unmarked Chart', npc: 'Hakon', role: 'Traveling merchant',
    site: 'shore', action: 'chart', goal: 'Study the sea chart at North Shore. An earlier discovery counts.',
    scene: 'Hakon unfolds a salt-stiffened chart. An inlet is drawn where no inlet exists. Its shore bears Edda’s three-stroke mark. "I bought this from a man who would not tell me his name," he says.',
    question: 'Something is approaching from beyond the headland. How do you prepare?',
    choices: [
      {id:'watch',label:'Post a watch along the shoreline',delta:{wood:-2,morale:4},
        result:'Two villagers take the first watch. Before sunrise they hear oars, though no sail is visible.'},
      {id:'supply',label:'Trade for supplies and keep the news close',delta:{food:-2,silver:3},
        result:'Hakon leaves you extra silver for the supplies. At dawn he is gone, but his ship remains moored.'}
    ]
  },
  {
    day: 7, title: 'The Ship Without a Banner', npc: 'Sigrid', role: 'Village elder',
    site: 'hall', action: 'talk', goal: 'Speak with Sigrid in the Great Hall.',
    scene: 'A longship slips into the harbor with no banner and no sound of song. One passenger comes ashore: a woman carrying a wooden bowl with three strokes cut into its rim. "I have been looking for this village," she says. "But it used to have another name."',
    question: 'Sigrid turns to you. Everyone is waiting for your answer.',
    choices: [
      {id:'welcome',label:'Bring the stranger into the hall',delta:{food:-3,morale:8},
        result:'You offer her a place by the fire. She sets the carved bowl on the table and says, "Then I must tell you what is under the mound."'},
      {id:'guard',label:'Let her stay at the harbor under watch',delta:{wood:2,morale:-4},
        result:'The stranger agrees to wait. At midnight the harbor watch finds a second set of footprints leading away from her empty ship.'}
    ]
  }
];

export function getWeekChapter(game) {
  if (!game || !Number.isInteger(game.day) || game.day < 1 || game.day > 7) return null;
  const chapter = WEEK_STORY[game.day - 1];
  const ready = Boolean(
    game.week?.progress?.[game.day] ||
    (game.day === 5 && game.clues?.stone) ||
    (game.day === 6 && game.clues?.chart)
  );
  const decision = game.week?.choices?.[game.day] || null;
  return {...chapter, ready, completed: Boolean(decision), decision};
}

export function markWeekProgress(game, actionId) {
  const chapter = getWeekChapter(game);
  if (!chapter || chapter.completed || chapter.action !== actionId) return game;
  return {...game, week: {...game.week, progress: {...(game.week?.progress || {}), [game.day]: true}}};
}

export function weekDecisionCount(game) {
  return Object.keys(game?.week?.choices || {}).filter(k => Number(k) >= 1 && Number(k) <= 7).length;
}
