/**
 * Created by 11Hopem
 */
export const TYPES = [{ id: 'video', label: 'Video' }, { id: 'photo', label: 'Photo' }];

export const MOVES = [
  { id: 'push', label: 'Push in', prompt: 'slow push in toward the subject', says: 'The camera moves closer. Attention narrows, tension grows.' },
  { id: 'pull', label: 'Pull back', prompt: 'slow pull back that reveals the surroundings', says: 'The camera moves away and shows where we are.' },
  { id: 'pan', label: 'Pan', prompt: 'slow pan from left to right', says: 'The camera turns sideways and follows the line of the scene.' },
  { id: 'tilt', label: 'Tilt up', prompt: 'slow tilt up', says: 'The camera looks up. Things feel taller.' },
  { id: 'orbit', label: 'Orbit', prompt: 'slow orbit around the subject', says: 'The camera circles the subject and gives it weight.' },
  { id: 'crane', label: 'Crane up', prompt: 'the camera rises on a crane and looks down', says: 'The camera rises. Good for an opening or an ending.' },
  { id: 'hand', label: 'Handheld', prompt: 'handheld camera with a slight natural sway', says: 'The camera breathes. It feels like somebody is there.' },
  { id: 'still', label: 'Locked off', prompt: 'static camera on a tripod', says: 'The camera stays put. Only the scene moves.' }
];

export const LENSES = [
  { id: '24', label: '24mm, wide', prompt: 'wide 24mm lens', zoom: 1 },
  { id: '35', label: '35mm, natural', prompt: '35mm lens', zoom: 1.12 },
  { id: '50', label: '50mm, like the eye', prompt: '50mm lens', zoom: 1.28 },
  { id: '85', label: '85mm, portrait', prompt: '85mm lens, shallow depth of field', zoom: 1.5 },
  { id: 'macro', label: 'Macro, very close', prompt: 'macro lens, very shallow depth of field', zoom: 1.9 }
];

export const LIGHTS = [
  { id: 'open', label: 'Leave it open', prompt: '' },
  { id: 'golden', label: 'Golden hour', prompt: 'golden hour, long warm shadows' },
  { id: 'blue', label: 'Blue hour', prompt: 'blue hour, soft cool light' },
  { id: 'noon', label: 'Hard midday sun', prompt: 'hard midday sun, crisp shadows' },
  { id: 'window', label: 'Light from a window', prompt: 'soft light from a window on one side' },
  { id: 'overcast', label: 'Overcast', prompt: 'flat overcast light, no hard shadows' },
  { id: 'neon', label: 'Neon at night', prompt: 'neon signs at night, coloured reflections' },
  { id: 'candle', label: 'One candle', prompt: 'a single warm candle, deep shadows' }
];

export const LOOKS = [
  { id: 'photo', label: 'Photoreal', prompt: 'photorealistic' },
  { id: 'film', label: '16mm film', prompt: '16mm film, visible grain, soft highlights' },
  { id: 'mono', label: 'Black and white', prompt: 'black and white, rich mid-tones' },
  { id: 'drawn', label: 'Hand-drawn', prompt: 'hand-drawn animation, painted backgrounds' },
  { id: 'clay', label: 'Stop motion', prompt: 'clay stop motion, visible fingerprints' }
];

export const FORMATS = [
  { id: '16:9', label: '16:9, screen' }, { id: '9:16', label: '9:16, phone' },
  { id: '1:1', label: '1:1, square' }, { id: '21:9', label: '21:9, cinema' }
];

export const LENGTHS = [{ id: '5', label: '5 seconds' }, { id: '8', label: '8 seconds' }, { id: '10', label: '10 seconds' }];

export const FIELDS = { type: TYPES, move: MOVES, lens: LENSES, light: LIGHTS, look: LOOKS, format: FORMATS, seconds: LENGTHS };

export const PLANS = [
  { id: 'plan_starter', name: 'Starter', price: 19, videos: 120 },
  { id: 'plan_pro', name: 'Pro', price: 49, videos: 450 },
  { id: 'plan_agency', name: 'Agency', price: 149, videos: 1800 }
];

const sample = (id, title, scene, move, lens, light, look = 'photo', seconds = '8') => ({ id, title, scene, type: 'video', move, lens, light, look, format: '16:9', seconds });

export const SHOTS = [
  sample('tiger', 'The stare', 'A tiger stands between two trees, looks straight into the lens and turns one ear.', 'push', '85', 'open'),
  sample('valley', 'First light', 'Fog lifts off a river between two granite cliffs, a line of pines in front.', 'pan', '35', 'golden', 'photo', '10'),
  sample('castle', 'Castle in fog', 'An old castle rises out of morning fog, one flag moving on the highest tower.', 'crane', '35', 'overcast'),
  sample('forest', 'Into the forest', 'Light falls through wet pines onto ferns, dust and insects drifting in the beam.', 'push', '24', 'open', 'photo', '10'),
  sample('storm', 'Storm front', 'A wall of dark cloud turns slowly above an empty plain.', 'tilt', '24', 'overcast', 'film', '10'),
  sample('peak', 'Last light', 'Red evening light climbs a bare mountain ridge until only the tip glows.', 'pull', '50', 'golden', 'photo', '10'),
  sample('harbour', 'Grey harbour', 'A city climbs the hill behind a harbour while one mast crosses the frame.', 'pan', '50', 'overcast', 'mono'),
  sample('nebula', 'Around a star', 'Glowing gas folds around a blue star, small stars passing in front.', 'orbit', '35', 'open', 'photo', '10'),
  sample('oil', 'Oil on water', 'Drops of oil drift on water above bright paint, joining and splitting.', 'still', 'macro', 'window', 'photo', '5'),
  sample('folds', 'Blue folds', 'Thin blue sheets roll over each other like slow waves.', 'pan', '35', 'blue'),
  sample('waves', 'Violet dusk', 'Smooth violet and orange waves rise and settle, no horizon in sight.', 'orbit', '24', 'neon'),
  sample('dust', 'Red beam', 'A red beam sweeps a dark wall covered in fine dust, scratches flashing as it passes.', 'hand', 'macro', 'open', 'film', '5')
];

const pick = (list, id) => list.find((item) => item.id === id) ?? list[0];
const clean = (text) => String(text ?? '').replace(/\s+/g, ' ').trim();

export function readShot(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const shot = { id: clean(raw.id).slice(0, 40), title: clean(raw.title).slice(0, 80), scene: clean(raw.scene).slice(0, 600) };
  for (const [field, list] of Object.entries(FIELDS)) shot[field] = pick(list, String(raw[field])).id;
  return shot;
}

export function buildPrompt(shot) {
  const lens = pick(LENSES, shot.lens).prompt;
  const light = pick(LIGHTS, shot.light).prompt;
  const video = shot.type !== 'photo';
  const scene = clean(shot.scene).replace(/[.,;:\s]+$/, '');
  return [
    scene && `${scene}.`,
    `Camera: ${video ? `${pick(MOVES, shot.move).prompt}, ` : ''}${lens}.`,
    light && `Light: ${light}.`,
    `Look: ${pick(LOOKS, shot.look).prompt}.`,
    video ? `Format: ${shot.format}, ${shot.seconds} seconds, one continuous shot.` : `Format: ${shot.format} still image.`
  ].filter(Boolean).join(' ');
}

export function summary(shot) {
  const lens = pick(LENSES, shot.lens).label.split(',')[0];
  return shot.type === 'photo' ? `Photo, ${lens}, ${shot.format}` : `${pick(MOVES, shot.move).label}, ${lens}, ${shot.seconds} s`;
}

const RULES = [
  [/\b(pixar|disney|ghibli|marvel|dreamworks|star wars|lego|pokemon|vogue|national geographic)\b/i, 'Leave studio and brand names out. Describe the style in your own words; some tools refuse the name and the result can break copyright.'],
  [/\b(4k|8k|ultra|hyper-?realistic|masterpiece|award-winning|best quality|trending|epic)\b/i, 'Words like “8k” or “masterpiece” add nothing. Spend them on texture, colour or weather.'],
  [/\b(zoom|pans?|panning|dolly|tracking shot|drone|orbits?|crane|handheld)\b/i, 'The scene already names a camera move. Keep that in the camera choice, otherwise two moves fight.'],
  [/\b(then|after that|afterwards|next|suddenly|meanwhile)\b/i, 'One shot holds one action. Put what happens next into its own shot.']
];

export function notes(shot) {
  const scene = clean(shot.scene);
  const words = scene ? scene.split(' ').length : 0;
  const found = [];
  if (words < 6) found.push('Say who or what is in the frame, where it is and what it does.');
  if (words > 60) found.push('Long scenes drift. Keep one action here and give the rest its own shot.');
  for (const [rule, text] of RULES) if ((shot.type !== 'photo' || rule !== RULES[3][0]) && rule.test(scene)) found.push(text);
  return found;
}

export const shotList = (shots) => shots.map((shot, at) => `Shot ${at + 1}: ${shot.title}\n${summary(shot)}\n${buildPrompt(shot)}\n`).join('\n');
