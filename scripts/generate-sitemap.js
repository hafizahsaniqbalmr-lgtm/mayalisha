import { writeFile, readFile } from 'node:fs/promises';
import { products, categories } from '../src/data/products.js';

let siteUrl=process.env.SITE_URL||process.env.CF_PAGES_URL||process.env.URL||'';
while(siteUrl.endsWith('/'))siteUrl=siteUrl.slice(0,-1);
const nl=String.fromCharCode(10);
if(!siteUrl){
  console.warn('SITE_URL is not set. Skipping absolute sitemap generation; set SITE_URL to the production origin in deployment settings.');
  process.exit(0);
}
const slug=value=>String(value||'').toLowerCase().trim().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'');
const urls=[{path:'/',priority:'1.0',changefreq:'daily'},...categories.filter(x=>x!=='All'&&products.some(p=>p.category===x)).map(x=>({path:'/category/'+slug(x),priority:'0.7',changefreq:'weekly'})),...products.map(p=>({path:'/product/'+slug(p.name)+'-'+p.id,priority:'0.6',changefreq:'weekly'}))];
const xml='<?xml version="1.0" encoding="UTF-8"?>'+nl+'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+nl+urls.map(u=>'  <url><loc>'+siteUrl+u.path+'</loc><changefreq>'+u.changefreq+'</changefreq><priority>'+u.priority+'</priority></url>').join(nl)+nl+'</urlset>'+nl;
await writeFile('dist/sitemap.xml',xml,'utf8');
try{
 const robots=await readFile('dist/robots.txt','utf8');
 await writeFile('dist/robots.txt',robots.split(nl).filter(line=>!line.startsWith('Sitemap:')).join(nl).trimEnd()+nl+'Sitemap: '+siteUrl+'/sitemap.xml'+nl,'utf8');
}catch{
 await writeFile('dist/robots.txt','User-agent: *'+nl+'Allow: /'+nl+'Sitemap: '+siteUrl+'/sitemap.xml'+nl,'utf8');
}
console.log('Generated sitemap with '+urls.length+' URLs for '+siteUrl);
