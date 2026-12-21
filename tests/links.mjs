import {readdirSync, readFileSync, existsSync} from 'node:fs';
import assert from 'node:assert/strict';
import {join,dirname} from 'node:path';
const files = readdirSync('.').filter(f=>f.endsWith('.html') && !f.startsWith('google'));
assert.equal(files.length,8);
const read = path => readFileSync(path,'utf8');
const urls = new Set();
const titles = new Set();
const sitemap = read('sitemap.xml');
for(const page of files){
  const doc=read(page);
  assert.equal((doc.match(/<h1\b/g)||[]).length,1,page);
  const ids = [...doc.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(ids.length,new Set(ids).size,page+' has duplicate IDs');
  titles.add(doc.match(/<title>(.*?)<\/title>/)[1]);
  const canonical=doc.match(/rel="canonical" href="([^"]+)"/)[1];
  assert(sitemap.includes('<loc>'+canonical+'</loc>'));
  urls.add(canonical);
  JSON.parse(doc.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1]);
  for(const [,ref] of doc.matchAll(/\b(?:href|src)="([^"]+)"/g)){
    if(ref.startsWith('https://')||ref.startsWith('mailto:'))continue;
    const [file,hash]=decodeURIComponent(ref).split('#');
    assert(existsSync(file||page),page+' missing '+file);
    if(hash)assert(read(file||page).includes('id="'+hash+'"'),page+' missing '+ref);
  }
}
assert.equal(urls.size,8);
assert.equal(titles.size,8);
for(const path of readdirSync('css').filter(name=>name.endsWith('.css')).map(name=>'css/'+name)){
  for(const [,url] of read(path).matchAll(/url\(([^)]+)\)/g)){
    assert(existsSync(join(dirname(path),url)),path+' missing '+url);
  }
}
console.log('Passed: all eight pages, anchors, metadata, sitemap, media and fonts.');
