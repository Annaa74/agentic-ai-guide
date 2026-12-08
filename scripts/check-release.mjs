import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {JSDOM} from 'jsdom';

const root=path.resolve(import.meta.dirname,'../.site');
const files=await fs.readdir(root,{recursive:true});
for(const file of files)assert.ok(!/brand-explorations|fredoka|\.env|archive|research\//i.test(file),`Draft/private file shipped: ${file}`);
const dom=new JSDOM(await fs.readFile(path.join(root,'index.html'),'utf8'),{url:'https://example.test/agentic-ai-guide/'});
const document=dom.window.document;
assert.equal(document.body.dataset.release,'true');
assert.equal(document.querySelector('[data-development-only]'),null);
let references=0;
async function localAsset(ref){
  const url=new URL(ref,'https://example.test/agentic-ai-guide/');
  assert.equal(url.origin,'https://example.test',`Unexpected remote build asset: ${ref}`);
  assert.ok(url.pathname.startsWith('/agentic-ai-guide/'),`Asset escapes repository subpath: ${ref}`);
  const file=path.join(root,decodeURIComponent(url.pathname.slice('/agentic-ai-guide/'.length)));
  assert.ok((await fs.stat(file)).isFile(),`Missing asset: ${ref}`);references++;
}
for(const node of document.querySelectorAll('script[src],link[rel="stylesheet"],link[rel="icon"],img[src]'))await localAsset(node.getAttribute('src')||node.getAttribute('href'));
for(const file of files.filter(file=>/\.(css|js)$/.test(file))){
  const text=await fs.readFile(path.join(root,file),'utf8');
  for(const match of text.matchAll(/assets\/[a-zA-Z0-9_.-]+/g))await localAsset(match[0]);
}
assert.ok(document.querySelector('meta[name="description"]')?.content);
const materials=JSON.parse(await fs.readFile(path.join(root,'materials.json'),'utf8'));
assert.equal(materials.notes.length,11);
dom.window.close();
console.log(`PASS: release assets (${references} references) resolve under a GitHub Pages repository subpath; development artifacts excluded.`);
