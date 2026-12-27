import { readdir, readFile, access } from 'node:fs/promises';
import path from 'node:path';
const root=process.cwd();
async function* walk(dir){for(const entry of await readdir(dir,{withFileTypes:true})){if(['node_modules','.git','dist'].includes(entry.name))continue;const p=path.join(dir,entry.name);if(entry.isDirectory())yield*walk(p);else if(p.endsWith('.md'))yield p;}}
let errors=0;
for await(const p of walk(root)){
  const text=await readFile(p,'utf8');
  for(const m of text.matchAll(/\]\(([^)\s]+)\)/g)){
    const target=m[1].split('#')[0];
    if(!target||/^(https?:|mailto:)/.test(target))continue;
    try{await access(path.resolve(path.dirname(p),decodeURIComponent(target)));}catch{console.error(path.relative(root,p)+': missing '+target);errors++;}
  }
}
if(errors)process.exitCode=1;else console.log('Local Markdown links checked.');
