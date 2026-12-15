import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { products, categories } from '../src/data/products.js';
import { contentPages } from '../src/data/contentPages.js';

let siteUrl=process.env.SITE_URL||'https://mayalisha.pages.dev';
while(siteUrl.endsWith('/'))siteUrl=siteUrl.slice(0,-1);
const nl=String.fromCharCode(10);
if(!siteUrl){
  console.warn('SITE_URL is not set. Skipping absolute sitemap generation; set SITE_URL to the production origin in deployment settings.');
  process.exit(0);
}
const slug=value=>String(value||'').toLowerCase().trim().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'');
const isHouseBrand=value=>/^(MAYALISHA STORE|Everyday Grocery)/i.test(String(value||''));
const escapeHtml=value=>String(value??'').replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const categoryDescriptions={
 Women:'Shop Pakistani stitched and unstitched suits, lawn, cotton, linen, embroidered outfits and elegant occasion wear.',
 Men:'Discover Pakistani eastern wear including shalwar kameez, kurtas, waistcoats and everyday traditional styles.',
 Beauty:'Browse beauty and skincare favourites to build your everyday self-care routine.',
 'Home & Living':'Find thoughtful home accents and practical essentials for comfortable living.',
 'Kitchen & Dining':'Explore useful kitchen and dining finds for everyday meals and moments.',
 'Home Appliances':'Browse practical home appliances selected for everyday convenience.',
 'Baby & Kids':'Discover useful picks and everyday essentials for little ones and growing families.',
 'Toys & Games':'Explore playful toys and games for fun, learning and family time.',
 'Sports & Outdoors':'Find useful gear and accessories for active days and outdoor plans.',
 'Fashion Accessories':'Complete your look with bags, accessories and everyday finishing touches.',
 Travel:'Explore practical travel essentials and accessories for your next journey.',
 'Office & Stationery':'Browse stationery and desk essentials for work, study and planning.',
 Grocery:'Discover everyday household and grocery essentials.'
};
const urls=[{path:'/',priority:'1.0',changefreq:'daily'},...categories.filter(x=>x!=='All'&&products.some(p=>p.category===x)).map(x=>({path:'/category/'+slug(x),priority:'0.7',changefreq:'weekly'})),...products.map(p=>({path:'/product/'+slug(p.name)+'-'+p.id,priority:'0.6',changefreq:'weekly'})),...contentPages.map(p=>({path:'/'+p.slug,priority:'0.4',changefreq:'monthly'}))];
const xml='<?xml version="1.0" encoding="UTF-8"?>'+nl+'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+nl+urls.map(u=>'  <url><loc>'+siteUrl+u.path+'</loc><changefreq>'+u.changefreq+'</changefreq><priority>'+u.priority+'</priority></url>').join(nl)+nl+'</urlset>'+nl;
await writeFile('dist/sitemap.xml',xml,'utf8');

const template=await readFile('dist/index.html','utf8');
const setMeta=(html,attribute,key,value)=>{
 const escaped=escapeHtml(value);
 const pattern=new RegExp('<meta\\s+'+attribute+'="'+key+'"[^>]*>','i');
 const tag='<meta '+attribute+'="'+key+'" content="'+escaped+'" />';
 return pattern.test(html)?html.replace(pattern,tag):html.replace('</head>',tag+nl+'  </head>');
};
const setTitle=(html,title)=>html.replace(new RegExp('<title>[\\s\\S]*?</title>','i'),'<title>'+escapeHtml(title)+'</title>');
let homepageHtml=setMeta(template,'property','og:url',siteUrl+'/');
homepageHtml=homepageHtml.replace('</head>','<link rel="canonical" href="'+escapeHtml(siteUrl+'/')+'" />'+nl+'  </head>');
await writeFile('dist/index.html',homepageHtml,'utf8');
const writeRoute=async(path,html)=>{
 const target='dist'+path+'/index.html';
 await mkdir(dirname(target),{recursive:true});
 await writeFile(target,html,'utf8');
};

const privateRoutes=[
 {path:'/wishlist',title:'Your Wishlist | MAYALISHA STORE',description:'Your saved MAYALISHA STORE products.'},
 {path:'/admin-login',title:'Admin Sign In | MAYALISHA STORE',description:'Authorised MAYALISHA STORE store administration access.'},
 {path:'/admin',title:'Store Admin Preview | MAYALISHA STORE',description:'Private local store management preview.'}
];
for(const route of privateRoutes){
 let html=setTitle(template,route.title);
 html=setMeta(html,'name','description',route.description);
 html=setMeta(html,'name','robots','noindex, nofollow');
 await writeRoute(route.path,html);
}

for(const category of categories.filter(x=>x!=='All'&&products.some(p=>p.category===x))){
 const path='/category/'+slug(category);
 const title='Shop '+category+' in Pakistan | MAYALISHA STORE';
 const description=categoryDescriptions[category]||'Explore the MAYALISHA STORE collection and discover everyday favourites.';
 let html=setTitle(template,title);
 html=setMeta(html,'name','description',description);
 html=setMeta(html,'property','og:title',title);
 html=setMeta(html,'property','og:description',description);
 html=setMeta(html,'property','og:url',siteUrl+path);
 html=setMeta(html,'property','og:type','website');
 html=setMeta(html,'name','twitter:title',title);
 html=setMeta(html,'name','twitter:description',description);
 html=html.replace('</head>','<link rel="canonical" href="'+escapeHtml(siteUrl+path)+'" />'+nl+'  </head>');
 const schema={'@context':'https://schema.org','@type':'CollectionPage',name:title,description,url:siteUrl+path,'isPartOf':{'@type':'WebSite',name:'MAYALISHA STORE',url:siteUrl}};
 html=html.replace('</head>','<script type="application/ld+json">'+JSON.stringify(schema)+'</script>'+nl+'</head>');
 const breadcrumbs={'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Home',item:siteUrl},{'@type':'ListItem',position:2,name:category,item:siteUrl+path}]};
 html=html.replace('</head>','<script type="application/ld+json">'+JSON.stringify(breadcrumbs)+'</script>'+nl+'</head>');
 await writeRoute(path,html);
}

for(const page of contentPages){
 const path='/'+page.slug;
 const title=page.seoTitle;
 const description=page.description;
 let html=setTitle(template,title);
 html=setMeta(html,'name','description',description);
 html=setMeta(html,'property','og:title',title);
 html=setMeta(html,'property','og:description',description);
 html=setMeta(html,'property','og:url',siteUrl+path);
 html=setMeta(html,'property','og:type','website');
 html=setMeta(html,'name','twitter:title',title);
 html=setMeta(html,'name','twitter:description',description);
 html=html.replace('</head>','<link rel="canonical" href="'+escapeHtml(siteUrl+path)+'" />'+nl+'  </head>');
 const schema={'@context':'https://schema.org','@type':'WebPage',name:title,description,url:siteUrl+path,'isPartOf':{'@type':'WebSite',name:'MAYALISHA STORE',url:siteUrl}};
 html=html.replace('</head>','<script type="application/ld+json">'+JSON.stringify(schema)+'</script>'+nl+'</head>');
 const breadcrumbs={'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Home',item:siteUrl},{'@type':'ListItem',position:2,name:page.title,item:siteUrl+path}]};
 html=html.replace('</head>','<script type="application/ld+json">'+JSON.stringify(breadcrumbs)+'</script>'+nl+'</head>');
 await writeRoute(path,html);
}

for(const product of products){
 const path='/product/'+slug(product.name)+'-'+product.id;
 const title=product.name+' | MAYALISHA STORE';
 const description=product.description||'Shop '+product.name+' at MAYALISHA STORE. Check price, availability and delivery across Pakistan.';
 const image=product.image||'';
 let html=setTitle(template,title);
 html=setMeta(html,'name','description',description);
 html=setMeta(html,'property','og:title',title);
 html=setMeta(html,'property','og:description',description);
 html=setMeta(html,'property','og:url',siteUrl+path);
 html=setMeta(html,'property','og:type','product');
 html=setMeta(html,'property','og:image',image);
 html=setMeta(html,'name','twitter:title',title);
 html=setMeta(html,'name','twitter:description',description);
 html=setMeta(html,'name','twitter:image',image);
 html=html.replace('</head>','<link rel="canonical" href="'+escapeHtml(siteUrl+path)+'" />'+nl+'  </head>');
 const schema={'@context':'https://schema.org','@type':'Product',name:product.name,description,image:product.images||[image],sku:String(product.id),brand:product.brand&&(product.brandVerified||isHouseBrand(product.brand))?{'@type':'Brand',name:product.brand}:undefined,offers:{'@type':'Offer',price:Number(product.price),priceCurrency:'PKR',availability:Number(product.stock)>0?'https://schema.org/InStock':'https://schema.org/OutOfStock',url:siteUrl+path}};
 html=html.replace('</head>','<script type="application/ld+json">'+JSON.stringify(schema)+'</script>'+nl+'</head>');
 const breadcrumbs={'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Home',item:siteUrl},{'@type':'ListItem',position:2,name:product.category,item:siteUrl+'/category/'+slug(product.category)},{'@type':'ListItem',position:3,name:product.name,item:siteUrl+path}]};
 html=html.replace('</head>','<script type="application/ld+json">'+JSON.stringify(breadcrumbs)+'</script>'+nl+'</head>');
 await writeRoute(path,html);
}

try{
 const robots=await readFile('dist/robots.txt','utf8');
 await writeFile('dist/robots.txt',robots.split(nl).filter(line=>!line.startsWith('Sitemap:')).join(nl).trimEnd()+nl+'Sitemap: '+siteUrl+'/sitemap.xml'+nl,'utf8');
}catch{
 await writeFile('dist/robots.txt','User-agent: *'+nl+'Allow: /'+nl+'Sitemap: '+siteUrl+'/sitemap.xml'+nl,'utf8');
}
console.log('Generated sitemap with '+urls.length+' URLs and pre-rendered '+(urls.length-1)+' category, product and content route heads for '+siteUrl);
