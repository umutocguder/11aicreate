/**
 * Created by 11Hopem
 */
import { esc, say } from './brand.js';
import { FIELDS, MOVES, SHOTS, buildPrompt, notes, readShot, shotList, summary } from './src/lib/studioEngine.js';

const KEY = '11takes';
const find = (id) => document.getElementById(id);
const form = find('shotForm');
const frame = find('frame');

const stored = (() => { try { return JSON.parse(localStorage.getItem(KEY)) ?? {}; } catch { return {}; } })();
let shot = readShot(stored.shot) ?? { ...SHOTS[0] };
let saved = Array.isArray(stored.saved) ? stored.saved.map(readShot).filter(Boolean) : [];

const keep = () => { try { localStorage.setItem(KEY, JSON.stringify({ shot, saved })); } catch { say('This browser does not store the list. Download it before you leave.'); } };
// The old version kept a typed e-mail address here.
for (const key of ['user', 'wallet', 'generations', 'telemetry']) try { localStorage.removeItem(`11aicreate_${key}`); } catch { break; }

const copy = async (text, message) => {
  try { await navigator.clipboard.writeText(text); say(message); } catch { say('Copying is blocked here. Select the text and copy it yourself.'); }
};
const show = (target, { type, move, lens, light, look, format, seconds }) => Object.assign(target.dataset, { type, move, lens, light, look, format, seconds });

function render() {
  show(frame, shot);
  const move = MOVES.find((item) => item.id === shot.move);
  const video = shot.type === 'video';
  find('caption').textContent = summary(shot);
  find('moveSays').textContent = video ? move.says : 'A photo has no move. Lens, light and format still count.';
  for (const field of ['type', 'move']) for (const button of form.querySelectorAll(`[data-${field}]`)) button.setAttribute('aria-pressed', String(button.dataset[field] === shot[field]));
  for (const element of form.querySelectorAll('[data-video]')) element.hidden = !video;
  find('prompt').textContent = buildPrompt(shot);
  const found = notes(shot);
  find('notes').innerHTML = (found.length ? found : ['One action, one camera. Ready to copy.']).map((text) => `<li>${esc(text)}</li>`).join('');
}

function renderSaved() {
  find('savedEmpty').hidden = saved.length > 0;
  find('savedActions').hidden = !saved.length;
  find('savedList').innerHTML = saved.map((item, at) => `<li><div><strong>${esc(item.title)}</strong><small>${esc(summary(item))}</small></div><button class="link" type="button" data-open="${at}">Open</button><button class="link" type="button" data-copy="${at}">Copy</button><button class="link" type="button" data-remove="${at}" aria-label="Remove ${esc(item.title)}">Remove</button></li>`).join('');
}

function load(next, picture) {
  shot = { ...next };
  form.scene.value = shot.scene;
  for (const field of ['lens', 'light', 'look', 'format', 'seconds']) form[field].value = shot[field];
  if (picture) frame.querySelector('img').src = picture;
  render();
  keep();
}

form.addEventListener('input', () => {
  shot = { ...shot, id: '', scene: form.scene.value };
  for (const field of ['lens', 'light', 'look', 'format', 'seconds']) shot[field] = form[field].value;
  render();
  keep();
});
form.addEventListener('submit', (event) => event.preventDefault());
form.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  for (const field of ['type', 'move']) if (button?.dataset[field]) { shot = { ...shot, [field]: button.dataset[field] }; render(); keep(); }
});

find('copyPrompt').addEventListener('click', () => copy(buildPrompt(shot), 'Prompt copied. Paste it into your video tool.'));
find('save').addEventListener('click', () => {
  if (!shot.scene.trim()) { say('Write the scene first.'); form.scene.focus(); return; }
  const title = SHOTS.find((item) => item.scene === shot.scene)?.title ?? shot.scene.trim().split(/\s+/).slice(0, 6).join(' ').replace(/[.,;:]+$/, '');
  saved = [...saved, { ...readShot(shot), title }];
  keep();
  renderSaved();
  say(`Shot ${saved.length} is on your list.`);
});
find('picture').addEventListener('change', (event) => {
  const [file] = event.target.files;
  if (!file) return;
  const image = frame.querySelector('img');
  if (image.src.startsWith('blob:')) URL.revokeObjectURL(image.src);
  image.src = URL.createObjectURL(file);
  image.onerror = () => { image.onerror = null; image.src = '/shots/tiger.jpg'; say('This file is not a picture the browser can open.'); };
});
find('savedList').addEventListener('click', (event) => {
  const { open, copy: copied, remove } = event.target.closest('button')?.dataset ?? {};
  if (open) { load(saved[open]); find('studio').scrollIntoView(); }
  if (copied) copy(buildPrompt(saved[copied]), 'Prompt copied.');
  if (remove) { saved = saved.filter((_, at) => at !== Number(remove)); keep(); renderSaved(); }
});
find('copyAll').addEventListener('click', () => copy(shotList(saved), 'The whole list is copied.'));
find('download').addEventListener('click', () => {
  const link = Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob([shotList(saved)], { type: 'text/plain;charset=utf-8' })), download: 'shot-list.txt' });
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
});

find('shots').addEventListener('click', (event) => {
  const { use, take } = event.target.closest('button')?.dataset ?? {};
  const picked = SHOTS.find((item) => item.id === (use ?? take));
  if (!picked) return;
  if (take) copy(buildPrompt(picked), 'Prompt copied. Paste it into your video tool.');
  else { load(picked, `/shots/${picked.id}.jpg`); find('studio').scrollIntoView(); say(`“${picked.title}” is in the studio.`); }
});

const viewfinder = find('viewfinder');
viewfinder.addEventListener('click', (event) => {
  const id = event.target.closest('button')?.dataset.move;
  if (!id) return;
  viewfinder.querySelector('.frame').dataset.move = id;
  find('viewfinderSays').textContent = MOVES.find((item) => item.id === id).says;
  for (const button of viewfinder.querySelectorAll('[data-move]:is(button)')) button.setAttribute('aria-pressed', String(button.dataset.move === id));
});

for (const button of document.querySelectorAll('[data-pause]')) button.addEventListener('click', () => {
  const paused = document.body.classList.toggle('paused');
  for (const each of document.querySelectorAll('[data-pause]')) each.textContent = paused ? 'Play the moves' : 'Pause the moves';
});

const known = SHOTS.find((item) => item.scene === shot.scene);
load(shot, known && `/shots/${known.id}.jpg`);
renderSaved();
