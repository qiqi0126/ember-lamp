// Self-contained release: no fetch, remote fonts, dynamic chunks or local server.
import {build} from 'esbuild'
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {extname} from 'node:path'
const read=file=>readFileSync(file,'utf8')
const mime={'.woff2':'font/woff2','.webp':'image/webp','.svg':'image/svg+xml'}
const data=path=>`data:${mime[extname(path)]};base64,${readFileSync('public'+path).toString('base64')}`
const js=(await build({entryPoints:['src/main.js'],bundle:true,minify:true,write:false,target:'es2022',format:'iife',loader:{'.css':'empty'},legalComments:'inline'})).outputFiles[0].text
const css=['public/type/ink.css','public/type/song.css','src/style.css'].map(read).join('\n').replace(/url\(['"]?(\/[^)'"\s]+)['"]?\)/g,(_,path)=>`url("${data(path)}")`)
const licenses=['node_modules/three/LICENSE',...['cinzel','ma-shan-zheng','noto-serif-sc'].map(name=>`public/type/${name}-LICENSE.txt`)].map(read).join('\n\n')
mkdirSync('public',{recursive:true})
writeFileSync('public/THREE-LICENSE.txt',read('node_modules/three/LICENSE'))
const html=read('index.html').replace(/<link rel="(?:stylesheet|preload)"[^>]+>/g,'').replace('/mark.svg',data('/mark.svg')).replace('</head>',()=>`<style>${css}</style></head>`).replace(/<script type="module"[^>]+><\/script>/,()=>`<script>${js.replace(/<\/script/gi,'<\\/script')}</script>`).replace('</body>',()=>`<template id="licenses">${licenses.replaceAll('&','&amp;').replaceAll('<','&lt;')}</template></body>`)
writeFileSync('雾港残灯.html',html)
console.log('Portable edition:',Buffer.byteLength(html),'bytes')
