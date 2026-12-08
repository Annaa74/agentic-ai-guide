import fs from 'node:fs/promises';
import path from 'node:path';
import {JSDOM} from 'jsdom';

// The release is an explicit copy, never the whole working directory.
const root=path.resolve(import.meta.dirname,'..');
const source=path.join(root,'dist'),target=path.join(root,'.site');
const dom=new JSDOM(await fs.readFile(path.join(source,'index.html'),'utf8'));
const document=dom.window.document;
document.body.dataset.release='true';
document.querySelectorAll('[data-development-only]').forEach(node=>node.remove());
const files=new Set(['materials.json','favicon.svg','assets/LICENSE',
  'assets/manrope-latin-wght-normal.woff2','assets/curiosity-creature.png',
  'assets/idea-loops.webp','assets/idea-book.webp','assets/idea-path.webp']);
for(const node of document.querySelectorAll('script[src],link[rel="stylesheet"]')){
  const file=node.getAttribute('src')||node.getAttribute('href');
  if(!/^[a-z-]+\.(?:js|css|svg)$/.test(file))throw Error(`Unexpected build input: ${file}`);
  files.add(file);
}
await fs.rm(target,{recursive:true,force:true});
await fs.mkdir(target,{recursive:true});
for(const file of [...files].sort()){
  await fs.mkdir(path.dirname(path.join(target,file)),{recursive:true});
  await fs.copyFile(path.join(source,file),path.join(target,file));
}
await fs.writeFile(path.join(target,'index.html'),dom.serialize());
await fs.writeFile(path.join(target,'.nojekyll'),'');
dom.window.close();
console.log(`Built ${files.size+2} production files in .site/`);
