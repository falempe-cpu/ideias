import {build} from 'esbuild';import fs from 'fs';
const r=await build({entryPoints:['src/main.js'],bundle:true,minify:true,write:false,format:'iife',target:'es2020',legalComments:'none'});
const b=(w)=>fs.readFileSync(`node_modules/@fontsource/barlow/files/barlow-latin-${w}-normal.woff2`).toString('base64');
const fonts=[500,700].map(w=>`@font-face{font-family:Barlow;font-weight:${w};src:url(data:font/woff2;base64,${b(w)}) format("woff2")}`).join('');
const js=r.outputFiles[0].text.replace(/<\/script/gi,'<\\/script');
const h=fs.readFileSync('src/index.html','utf8').replace('/*FONTES*/',()=>fonts).replace('/*CODIGO*/',()=>js);
fs.writeFileSync('prova-visual.html',h);console.log((h.length/1024).toFixed(0)+' KB');
