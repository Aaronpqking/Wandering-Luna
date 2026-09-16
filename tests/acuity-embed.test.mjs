import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { runInNewContext } from 'node:vm';
import ts from 'typescript';
import { renderToStaticMarkup } from 'react-dom/server';
import { bookingCopy } from '../lib/acuity.ts';
import * as acuity from '../lib/acuity.ts';
import { social } from '../lib/site-config.ts';

const require = createRequire(import.meta.url);
// Render the actual component at each hook state using existing TypeScript/React.
// No browser, network, test framework dependency or copied rendering logic.
function render(status, locale, url = 'https://example.as.me/', scripts = [], bookingMode = 'general', hydrated = true) {
  const exports = {};
  const source = ts.transpileModule(readFileSync(new URL('../components/acuity-embed.tsx', import.meta.url), 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
  }).outputText;
  runInNewContext(source, { exports, require: name => {
    if (name === 'react') return { useSyncExternalStore: () => hydrated, useRef: () => ({ current: null }), useState: () => [status, () => {}], useEffect: () => {} };
    if (name === 'next/script') return { default: props => { scripts.push(props); return null; } };
    if (name === '@/lib/analytics') return { trackOnlineEvent: () => {} };
    if (name === '@/lib/acuity') return acuity;
    if (name === '@/lib/site-config') return { social };
    return require(name);
  }});
  return renderToStaticMarkup(exports.AcuityEmbed({url,locale,bookingMode}));
}
for (const locale of ['en','es']) {
  test(`${locale}: real official embed retains src, dimensions and one resize script`, () => {
    const url = 'https://app.acuityscheduling.com/schedule.php?owner=27665077&ref=embedded_csp';
    const scripts = [];
    const html = render('loaded', locale, url, scripts);
    const escaped = url.replaceAll('&', '&amp;');
    assert.ok(html.includes(`src="${escaped}"`));
    assert.ok(html.includes(`href="${escaped}"`));
    assert.match(html, /<iframe[^>]*width="100%"[^>]*height="800"[^>]*frameBorder="0"[^>]*allow="payment"/);
    assert.equal(scripts.length, 1);
    assert.equal(scripts[0].src, 'https://embed.acuityscheduling.com/js/embed.js');
    assert.equal(scripts[0].strategy, 'afterInteractive');
  });
  test(`${locale}: loaded embed never displays unavailable or loading message`, () => {
    const html=render('loaded',locale);
    assert.ok(!html.includes(bookingCopy[locale].unavailable));
    assert.ok(!html.includes(bookingCopy[locale].loading));
    assert.ok(html.includes(bookingCopy[locale].direct));
  });
  test(`${locale}: loading and recovery states remain distinct`, () => {
    assert.ok(render('loading',locale).includes(bookingCopy[locale].loading));
    assert.ok(render('unavailable',locale).includes(bookingCopy[locale].unavailable));
  });
  test(`${locale}: iframe delegates payment only and preserves direct recovery`, () => {
    const html=render('loaded',locale);
    assert.match(html, /<iframe[^>]*allow="payment"/);
    assert.ok(html.includes('title="'+bookingCopy[locale].frameTitle+'"'));
    assert.match(html, /<a href="https:\/\/example.as.me\/"/);
    assert.ok(!html.includes('sandbox='));
  });
}

for (const locale of ['en', 'es']) test(`${locale}: online iframe waits for hydration, retaining no-JS recovery`, () => {
  const scripts = [];
  const url = 'https://example.as.me/?calendarID=123';
  const serverHtml = render('loading', locale, url, scripts, 'online-classes', false);
  assert.ok(!serverHtml.includes('<iframe'));
  assert.ok(serverHtml.includes(`href="${url}"`));
  assert.equal(scripts.length, 0);
  const html = render('loaded', locale, url, scripts, 'online-classes', true);
  assert.match(html, /<iframe[^>]*loading="lazy"/);
  assert.ok(html.includes(acuity.onlineBookingCopy[locale].frameTitle));
  assert.equal(scripts.length, 1);
  assert.ok(!html.includes(bookingCopy[locale].loading));
});
