import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { runInNewContext } from 'node:vm';
import ts from 'typescript';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { secondaryContent } from '../lib/secondary-content.ts';
import { parseSchedulerUrl } from '../lib/acuity.ts';
import { trackOnlineEvent } from '../lib/analytics.ts';

const require = createRequire(import.meta.url);
for (const raw of ['', 'https://zoom.us/j/private', 'http://example.as.me/', 'https://example.as.me/?email=private', 'https://example.as.me/?calendarID=123']) {
  test(`online configuration is independently validated: ${raw || 'absent'}`, () => {
    const output = execFileSync(process.execPath, ['--experimental-strip-types', '--input-type=module', '-e', "import {bookingConfig} from './lib/acuity.ts'; console.log(JSON.stringify(bookingConfig));"], {
      env: {...process.env, NEXT_PUBLIC_ACUITY_SCHEDULER_URL:'https://general.as.me/', NEXT_PUBLIC_ACUITY_ONLINE_CLASSES_URL:raw}, encoding:'utf8',
    });
    const config=JSON.parse(output);
    assert.equal(config.general.url,'https://general.as.me/');
    assert.equal(config['online-classes'].url,parseSchedulerUrl(raw));
  });
}
for (const locale of ['en','es']) for (const configured of [false,true]) {
  test(`${locale}: online page ${configured?'reuses the configured embed':'renders Coming Soon without an iframe'}`,()=>{
    const scripts=[];
    const url=configured?'https://example.as.me/?calendarID=123':null;
    function load(path) {
      const exports={};
      const source=ts.transpileModule(readFileSync(path,'utf8'), {compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX}}).outputText;
      runInNewContext(source,{exports,require:name=>{
        if(name==='@/lib/secondary-content')return {secondaryContent};
        if(name==='@/lib/acuity')return {bookingConfig:{'online-classes':{url}}};
        if(name==='@/lib/site-config')return {social:{instagram:{url:'https://www.instagram.com/wandering_luna_/'}}};
        if(name==='@/components/acuity-embed')return {AcuityEmbed:props=>{scripts.push(props);return React.createElement('iframe',{src:props.url,title:'booking'});}};
        if(name==='@/components/acuity-scheduler')return load('components/acuity-scheduler.tsx');
        if(name==='@/components/online-classes-actions')return {OnlinePageView:()=>null,OnlineClassesLink:({href,label})=>React.createElement('a',{href},label)};
        if(name==='./editorial')return {PageHero:({page})=>React.createElement('h1',null,page.title),EditorialSection:({title,children})=>React.createElement('section',null,React.createElement('h2',null,title),children)};
        return require(name);
      }});
      return exports;
    }
    const html=renderToStaticMarkup(load('components/secondary/online-classes.tsx').OnlineClassesPage({locale}));
    assert.equal((html.match(/<iframe/g)||[]).length,configured?1:0);
    assert.equal((html.match(/<details/g)||[]).length,5);
    assert.ok(html.includes('href="#online-booking"'));
    if(configured) assert.deepEqual(scripts.map(props => ({...props})),[{url,locale,bookingMode:'online-classes'}]);
    else assert.ok(html.includes(secondaryContent[locale].onlineClasses.comingTitle));
    assert.ok(!/zoom\.us|meet\.google|BUSINESS_FACT_REQUIRED/.test(html));
  });
}
test('analytics has no server side effects and projects only safe context fields',()=>{
  trackOnlineEvent('online_classes_page_view',{language:'en',source:'online-classes',cta_location:'page'});
  const events=[];
  globalThis.window={dispatchEvent:event=>events.push(event.detail)};
  try {
    trackOnlineEvent('online_classes_booking_cta_click',{language:'es',source:'online-classes',cta_location:'hero',email:'not-forwarded',url:'not-forwarded'});
    assert.deepEqual(events,[{name:'online_classes_booking_cta_click',language:'es',source:'online-classes',cta_location:'hero'}]);
  } finally {delete globalThis.window;}
});
