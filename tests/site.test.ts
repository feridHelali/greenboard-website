import { test } from 'node:test';
import assert from 'node:assert/strict';
import { strokeWidth, gridLines, midpoint, chalks } from '../src/lib/chalk.ts';
import { release, whatsappLink, mailLink, site, contact, pricing, messages } from '../src/config.ts';

test('tarifs : 60 DT en Tunisie, 20 € ailleurs, cohérents avec les messages d’achat', () => {
  assert.deepEqual([pricing.tunisia.amount, pricing.tunisia.currency], [60, 'TND']);
  assert.deepEqual([pricing.international.amount, pricing.international.currency], [20, 'EUR']);
  assert.ok(messages.buyTunisia.includes(pricing.tunisia.label));
  assert.ok(messages.buyInternational.includes(pricing.international.label));
});

test('épaisseur : souris et doigt ignorent la pression', () => {
  assert.equal(strokeWidth(4, 0.5, 'mouse'), 4);
  assert.equal(strokeWidth(4, 0, 'pen'), 4);
});

test('épaisseur : le stylet suit la pression, bornée', () => {
  assert.equal(strokeWidth(10, 0.0001, 'pen').toFixed(2), '4.00');
  assert.equal(strokeWidth(10, 1, 'pen'), 18);
  assert.equal(strokeWidth(10, 5, 'pen'), 18);
  assert.ok(strokeWidth(10, 0.3, 'pen') < strokeWidth(10, 0.8, 'pen'));
});

test('lissage : point milieu', () => {
  assert.deepEqual(midpoint({ x: 0, y: 0 }, { x: 10, y: 4 }), { x: 5, y: 2 });
});

test('fonds : uni sans ligne, quadrillage régulier, Seyès avec un grand interligne sur quatre', () => {
  assert.deepEqual(gridLines('uni', 320, 160), { h: [], v: [] });
  const q = gridLines('quadrillage', 320, 160, 32);
  assert.equal(q.v.length, 9);
  assert.equal(q.h.length, 4);
  const s = gridLines('seyes', 320, 160, 32);
  assert.equal(s.h.filter((l) => l.strong).length, Math.floor(s.h.length / 4));
  assert.equal(s.v[0].pos, 64);
  assert.ok(s.v[0].strong);
});

test('craies : couleurs hexadécimales distinctes', () => {
  const colors = chalks.map((c) => c.color);
  assert.equal(new Set(colors).size, colors.length);
  for (const c of colors) assert.match(c, /^#[0-9A-F]{6}$/i);
});

test('release : liens « latest » sans numéro de version, empreinte au bon format', () => {
  assert.match(release.setup.url, /\/releases\/latest\/download\/GreenBoard-Setup\.exe$/);
  assert.doesNotMatch(release.setup.file, /\d+\.\d+/);
  assert.match(release.version, /^\d+\.\d+\.\d+$/);
  if (release.setup.sha256) assert.match(release.setup.sha256, /^[0-9a-f]{64}$/);
  assert.match(site.url, /^https:\/\//);
});

test('contact : liens WhatsApp et e-mail encodés', () => {
  assert.match(whatsappLink('Bonjour à tous'), /^https:\/\/wa\.me\/\d+\?text=Bonjour%20%C3%A0%20tous$/);
  const mail = mailLink('Numéro de série');
  if (contact.email) assert.match(mail, /^mailto:[^?]+\?subject=Num%C3%A9ro%20de%20s%C3%A9rie$/);
  else assert.equal(mail, ''); // e-mail non publié : lien masqué
});
