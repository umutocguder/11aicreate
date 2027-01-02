/**
 * Created by 11Hopem
 * Copyright (c) 2026 11Hopem. All rights reserved.
 * Licensed under 11Hopem Proprietary License.
 */

import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { FIELDS, MOVES, PLANS, SHOTS, buildPrompt, notes, readShot, shotList, summary } from '../web/src/lib/studioEngine.js';

const ROOT = path.resolve(import.meta.dirname, '..');
const read = (file) => fs.readFileSync(path.join(ROOT, file), 'utf8');
const base = { scene: 'A dancer turns slowly in an empty hall.', type: 'video', move: 'orbit', lens: '85', light: 'window', look: 'mono', format: '9:16', seconds: '5' };

test('a video prompt names scene, camera, light, look and format once each', () => {
  assert.equal(
    buildPrompt(base),
    'A dancer turns slowly in an empty hall. Camera: slow orbit around the subject, 85mm lens, shallow depth of field. Light: soft light from a window on one side. Look: black and white, rich mid-tones. Format: 9:16, 5 seconds, one continuous shot.'
  );
  assert.equal(summary(base), 'Orbit, 85mm, 5 s');
});

test('a photo prompt has no move and no length, open light is left out', () => {
  const prompt = buildPrompt({ ...base, type: 'photo', light: 'open' });
  assert.doesNotMatch(prompt, /orbit|seconds|Light:/);
  assert.match(prompt, /9:16 still image\.$/);
  assert.equal(summary({ ...base, type: 'photo' }), 'Photo, 85mm, 9:16');
});

test('saved shots are read safely', () => {
  for (const bad of [null, undefined, 'text', 7]) assert.equal(readShot(bad), null);
  const shot = readShot({ scene: `  a   b  ${'x'.repeat(900)}`, move: 'nowhere', lens: 'nope', type: {}, format: '16:9' });
  assert.equal(shot.scene.length, 600);
  for (const [field, list] of Object.entries(FIELDS)) assert.ok(list.some((item) => item.id === shot[field]), field);
});

test('notes point at brand names, filler words, a second camera move and a second action', () => {
  assert.deepEqual(notes(base), []);
  assert.equal(notes({ ...base, scene: 'Epic 8k Pixar dragon, drone zoom, then it flies' }).length, 4);
  assert.equal(notes({ ...base, scene: '' }).length, 1);
});

test('every sample shot has a known move, its picture and a clean prompt', () => {
  assert.equal(new Set(SHOTS.map((shot) => shot.id)).size, SHOTS.length);
  for (const shot of SHOTS) {
    assert.ok(MOVES.some((move) => move.id === shot.move), shot.id);
    assert.ok(fs.statSync(path.join(ROOT, 'public/shots', `${shot.id}.jpg`)).size > 10000, shot.id);
    assert.deepEqual(notes(shot), [], shot.id);
  }
  assert.equal(shotList(SHOTS).match(/^Shot \d+: /gm).length, SHOTS.length);
});

test('the page shows the planned prices and has every element the script asks for', () => {
  const page = read('public/index.html');
  for (const plan of PLANS) assert.ok(page.includes(`$${plan.price}`), plan.name);
  assert.match(page, /nothing is on sale/);
  const ids = [...read('public/app.js').matchAll(/find\('([\w-]+)'\)/g)].map((match) => match[1]);
  assert.ok(ids.length > 5);
  for (const id of ids) assert.ok(page.includes(`id="${id}"`), id);
});

test('the site talks to no other server and ships the engine it was tested with', () => {
  for (const file of ['public/app.js', 'web/src/lib/studioEngine.js']) assert.doesNotMatch(read(file), /fetch\(|XMLHttpRequest|apiKey|https?:\/\//, file);
  assert.equal(read('public/src/lib/studioEngine.js'), read('web/src/lib/studioEngine.js'));
  assert.equal(read('_headers'), read('public/_headers'));
  assert.match(read('public/_headers'), /connect-src 'self'/);
});

test('removed files redirect home even while an old copy is cached', () => {
  const rules = read('public/_redirects').split('\n');
  for (const path of ['/videos/*', '/src/telemetry/*', '/src/lib/supabaseClient.js']) assert.ok(rules.includes(`${path} / 301`), path);
});

test('the iPhone and Android sources are in place', () => {
  for (const file of ['ios/ElevenAICreate/Sources/ElevenAICreateApp.swift', 'ios/ElevenAICreate/Sources/ContentView.swift', 'android/app/src/main/java/com/elevenaicreate/app/ElevenAICreateApp.kt', 'android/app/src/main/java/com/elevenaicreate/app/Theme.kt']) {
    assert.ok(fs.existsSync(path.join(ROOT, file)), file);
  }
});
