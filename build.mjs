import {build} from 'esbuild';
import fs from 'node:fs/promises';
import path from 'node:path';
import {createRequire} from 'node:module';
await fs.mkdir('dist/server',{recursive:true});
const b=await build({tsconfigRaw:{compilerOptions:{jsx:'react'}},entryPoints:['./src.tsx'],bundle:true,plugins:[{name:'explicit-resolution',setup(b){b.onResolve({filter:/.*/},args=>{const base=args.importer?path.dirname(args.importer):process.cwd();return {path:args.path.startsWith('.')?path.resolve(base,args.path):createRequire(path.join(base,'package.json')).resolve(args.path),namespace:'project'}});b.onLoad({filter:/.*/,namespace:'project'},async args=>({contents:await fs.readFile(args.path,'utf8'),loader:args.path.endsWith('.tsx')?'tsx':args.path.endsWith('.ts')?'ts':'js'}))}}],minify:true,write:false,format:'iife',target:'es2022',define:{'process.env.NODE_ENV':'"production"'}});
const css=await fs.readFile('style.css','utf8');
const html=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>KAY Panel Beating | Vehicle Body Repairs in Bulawayo</title><meta name="description" content="Professional panel beating and vehicle body repair enquiries in Bulawayo, Zimbabwe. Request a quotation from KAY Panel Beating."><meta property="og:title" content="KAY Panel Beating — Restoring Vehicles. Rebuilding Confidence."><meta property="og:description" content="Vehicle body repairs in Bulawayo, Zimbabwe."><meta property="og:type" content="website"><meta name="theme-color" content="#15191e"><link rel="preconnect" href="https://images.unsplash.com"><style>${css}</style></head><body><div id="root"></div><script>${b.outputFiles[0].text.replaceAll('</script','<\\/script')}</script></body></html>`;
await fs.writeFile('dist/server/index.js',`const HTML=${JSON.stringify(html)};\n`+await fs.readFile('server.js','utf8'));
await fs.mkdir('dist/public',{recursive:true});
await fs.writeFile('dist/public/index.html',html);
for(const p of ["services/detailing-and-protection","services/vinyl-wrapping","services/paint-protection-film","services/ceramic-coating","services/detailing","services/car-covers",'about','services','gallery','our-work','quote','contact','privacy','terms']){await fs.mkdir(`dist/public/${p}`,{recursive:true});await fs.writeFile(`dist/public/${p}/index.html`,html);}
await fs.writeFile('dist/public/.nojekyll','');
await fs.writeFile('dist/public/robots.txt','User-agent: *\nAllow: /\nSitemap: https://andrewmadume.github.io/kay-panel-beating/sitemap.xml');
await fs.writeFile('dist/public/sitemap.xml',`<?xml version="1.0"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['',"services/detailing-and-protection","services/vinyl-wrapping","services/paint-protection-film","services/ceramic-coating","services/detailing","services/car-covers",'about','services','gallery','our-work','quote','contact'].map(p=>`<url><loc>https://andrewmadume.github.io/kay-panel-beating/${p}</loc></url>`).join('')}</urlset>`);
console.log('Production Worker built successfully');


