import { access, readFile } from 'node:fs/promises';
import { products, categories } from '../src/data/products.js';
import { contentPages } from '../src/data/contentPages.js';

const siteUrl=(process.env.SITE_URL||process.env.CF_PAGES_URL||process.env.URL||'').replace(/\/+$/,'');
if(!siteUrl)throw new Error('SITE_URL must be set before validating the production build.');
const slug=value=>String(value||'').toLowerCase().trim().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'');
const categoryList=categories.filter(x=>x!=='All'&&products.some(p=>p.category===x));
const expectedCount=1+categoryList.length+products.length+contentPages.length;
const sitemap=await readFile('dist/sitemap.xml','utf8');
const sitemapCount=(sitemap.match(/<url>/g)||[]).length;
if(sitemapCount!==expectedCount)throw new Error('Sitemap URL count mismatch: expected '+expectedCount+', received '+sitemapCount+'.');
const robots=await readFile('dist/robots.txt','utf8');
if(!robots.includes('Sitemap: '+siteUrl+'/sitemap.xml'))throw new Error('robots.txt does not point to the production sitemap.');
const root=await readFile('dist/index.html','utf8');
if(!root.includes('OnlineStore'))throw new Error('Homepage store structured data is missing.');
if(!root.includes('<link rel="canonical" href="'+siteUrl+'/"'))throw new Error('Homepage canonical URL is missing.');
if((root.match(/<link rel="canonical"/g)||[]).length!==1)throw new Error('Homepage must contain exactly one canonical link.');
for(const category of categoryList){
 const path='/category/'+slug(category);
 const html=await readFile('dist'+path+'/index.html','utf8');
 if(!html.includes('Shop '+category+' in Pakistan | MAYALISHA'))throw new Error('Missing unique category title: '+category);
 if(!html.includes(siteUrl+path))throw new Error('Missing canonical URL for category: '+category);
 if((html.match(/<link rel="canonical"/g)||[]).length!==1)throw new Error('Category must contain exactly one canonical link: '+category);
 if(!/<meta name="description" content="[^"]+"/.test(html))throw new Error('Category description is missing: '+category);
 if(!html.includes('"@type":"CollectionPage"'))throw new Error('Missing CollectionPage schema for category: '+category);
 if(!html.includes('"@type":"BreadcrumbList"'))throw new Error('Missing breadcrumb schema: '+category);
}
for(const page of contentPages){
 const path='/'+page.slug;
 const html=await readFile('dist'+path+'/index.html','utf8');
 if(!html.includes(page.seoTitle))throw new Error('Missing unique content-page title: '+page.slug);
 if(!html.includes(siteUrl+path))throw new Error('Missing canonical URL for content page: '+page.slug);
 if((html.match(/<link rel="canonical"/g)||[]).length!==1)throw new Error('Content page must contain exactly one canonical link: '+page.slug);
 if(!/<meta name="description" content="[^"]+"/.test(html))throw new Error('Content-page description is missing: '+page.slug);
 if(!html.includes('"@type":"WebPage"'))throw new Error('Missing WebPage schema for content page: '+page.slug);
 if(!html.includes('"@type":"BreadcrumbList"'))throw new Error('Missing breadcrumb schema: '+page.slug);
}
for(const product of products){
 const path='/product/'+slug(product.name)+'-'+product.id;
 const html=await readFile('dist'+path+'/index.html','utf8');
 if(!html.includes(String(product.name).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')+' | MAYALISHA'))throw new Error('Missing unique product title: '+product.name);
 if(!html.includes(siteUrl+path))throw new Error('Missing canonical URL for product: '+product.name);
 if((html.match(/<link rel="canonical"/g)||[]).length!==1)throw new Error('Product must contain exactly one canonical link: '+product.name);
 if(!/<meta name="description" content="[^"]+"/.test(html))throw new Error('Product description is missing: '+product.name);
 if(!html.includes('"@type":"Product"'))throw new Error('Missing Product schema for product: '+product.name);
 if(!html.includes('"@type":"BreadcrumbList"'))throw new Error('Missing breadcrumb schema: '+product.name);
}
for(const route of ['/wishlist','/admin-login','/admin']){
 const html=await readFile('dist'+route+'/index.html','utf8');
 if(!html.includes('noindex, nofollow'))throw new Error('Private route is missing noindex metadata: '+route);
}
const redirects=await readFile('dist/_redirects','utf8');
if(redirects.split('\n').some(line=>line.trim().startsWith('/*')))throw new Error('A global SPA fallback would mask real 404 responses.');
const notFound=await readFile('dist/404.html','utf8');
if(!notFound.includes('name="robots" content="noindex, follow"'))throw new Error('Custom 404 page is missing noindex metadata.');
await access('dist/_redirects');
await access('dist/_headers');
console.log('Production validation passed: '+expectedCount+' sitemap URLs, '+categoryList.length+' category routes, '+products.length+' product routes, '+contentPages.length+' content pages, unique metadata, structured data and crawler files.');
