import React, { useMemo, useState } from 'react';
import { Search, ShoppingBag, Menu, X, Heart, ArrowRight, SlidersHorizontal, Instagram, Facebook, Truck, ShieldCheck, RefreshCw, ChevronDown, Plus, Minus, Trash2, Sparkles } from 'lucide-react';

const products = [
 {id:1,name:'Everyday Essential Tee',category:'Men',type:'T-Shirts',price:1890,old:2290,tag:'BESTSELLER',tone:'sand',image:'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85'},
 {id:2,name:'The Classic Straight Jean',category:'Men',type:'Jeans',price:4290,old:4990,tag:'NEW',tone:'blue',image:'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=85'},
 {id:3,name:'Soft Drape Co-ord Set',category:'Women',type:'Co-ords',price:5490,old:null,tag:'JUST IN',tone:'rose',image:'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=85'},
 {id:4,name:'Everyday Tote',category:'Women',type:'Accessories',price:2790,old:null,tag:'',tone:'cream',image:'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=85'},
 {id:5,name:'Glow Hydrating Serum',category:'Beauty',type:'Skincare',price:2190,old:2590,tag:'TOP RATED',tone:'peach',image:'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85'},
 {id:6,name:'Daily Radiance Set',category:'Beauty',type:'Skincare',price:3890,old:null,tag:'',tone:'pink',image:'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=900&q=85'},
 {id:7,name:'Relaxed Fit Shirt',category:'Men',type:'Shirts',price:3290,old:null,tag:'NEW',tone:'olive',image:'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=900&q=85'},
 {id:8,name:'Modern Minimal Dress',category:'Women',type:'Dresses',price:4990,old:5790,tag:'SALE',tone:'lilac',image:'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=85'}
];
const WHATSAPP_NUMBER = '923100006972';
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
const money = n => 'Rs. ' + Number(n).toLocaleString('en-PK');
const categories = ['All','Women','Men','Beauty'];
function App(){
 const [category,setCategory]=useState('All');
 const [query,setQuery]=useState('');
 const [cart,setCart]=useState([]);
 const [drawer,setDrawer]=useState(false);
 const [mobileMenu,setMobileMenu]=useState(false);
 const [sort,setSort]=useState('featured');
 const [liked,setLiked]=useState([]);
 const [notice,setNotice]=useState('');
 const [showAll,setShowAll]=useState(false);
 const filtered=useMemo(()=>products.filter(p=>(category==='All'||p.category===category)&& (p.name+' '+p.type+' '+p.category).toLowerCase().includes(query.toLowerCase())).sort((a,b)=>sort==='low'?a.price-b.price:sort==='high'?b.price-a.price:0),[category,query,sort]);
 const count=cart.reduce((n,p)=>n+p.qty,0);
 const total=cart.reduce((n,p)=>n+p.price*p.qty,0);
 const add=p=>{setCart(old=>{const found=old.find(x=>x.id===p.id);return found?old.map(x=>x.id===p.id?{...x,qty:x.qty+1}:x):[...old,{...p,qty:1}]});setNotice(p.name+' added to bag');setTimeout(()=>setNotice(''),2200)};
 const qty=(id,d)=>setCart(old=>old.map(p=>p.id===id?{...p,qty:p.qty+d}:p).filter(p=>p.qty>0));
 const checkout=()=>{const text='Hello MAYALISHA! I would like to place an order:\n'+cart.map(p=>p.name+' x '+p.qty+' — '+money(p.price*p.qty)).join('\n')+'\n\nTotal: '+money(total)+'\nPlease share the next steps.';window.open(WHATSAPP_URL+'?text='+encodeURIComponent(text),'_blank')};
 const jump=c=>{setCategory(c);setMobileMenu(false);document.getElementById('shop')?.scrollIntoView({behavior:'smooth'})};
 return <div className="site">
  <div className="announcement">A LITTLE SOMETHING FOR YOUR EVERYDAY <span>✦</span> FREE DELIVERY ON ORDERS OVER RS. 5,000</div>
  <header className="header">
   <button className="icon-btn mobile-only" onClick={()=>setMobileMenu(!mobileMenu)} aria-label="Open menu">{mobileMenu?<X/>:<Menu/>}</button>
   <nav className={'nav '+(mobileMenu?'nav-open':'')}><button onClick={()=>jump('Women')}>WOMEN</button><button onClick={()=>jump('Men')}>MEN</button><button onClick={()=>jump('Beauty')}>BEAUTY</button><button onClick={()=>jump('All')}>NEW & ALL</button></nav>
   <a className="wordmark" href="#" onClick={e=>{e.preventDefault();setCategory('All');window.scrollTo({top:0,behavior:'smooth'})}}>MAYALISHA<span>FASHION & BEAUTY</span></a>
   <div className="header-actions"><label className="searchbox"><Search size={17}/><input placeholder="Search pieces..." value={query} onChange={e=>{setQuery(e.target.value);document.getElementById('shop')?.scrollIntoView({behavior:'smooth'})}} /></label><button className="icon-btn bag-btn" onClick={()=>setDrawer(true)} aria-label="Shopping bag"><ShoppingBag/><i>{count}</i></button></div>
  </header>
  <main>
   <section className="hero">
    <div className="hero-copy"><p className="eyebrow"><Sparkles size={14}/> THE EVERYDAY EDIT</p><h1>Feel good.<br/><em>Look like you.</em></h1><p className="hero-text">A thoughtful mix of fashion and beauty, made for every version of you.</p><button className="dark-btn" onClick={()=>jump('All')}>EXPLORE THE COLLECTION <ArrowRight size={16}/></button><div className="hero-note">STYLE THAT FEELS LIKE YOURS <span>✳</span></div></div>
    <div className="hero-image"><img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1500&q=90" alt="Fashion editorial featuring modern everyday style"/><div className="image-stamp">YOUR<br/>NEW<br/><i>FAVOURITE</i></div></div>
   </section>
   <section className="category-strip"><button onClick={()=>jump('Women')}><span className="cat-number">01 /</span> WOMENSWEAR <ArrowRight/></button><button onClick={()=>jump('Men')}><span className="cat-number">02 /</span> MENSWEAR <ArrowRight/></button><button onClick={()=>jump('Beauty')}><span className="cat-number">03 /</span> BEAUTY <ArrowRight/></button></section>
   <section className="editorial"><div className="editorial-image"><img src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=85" alt="Women's fashion editorial"/></div><div className="editorial-copy"><p className="eyebrow">CURATED FOR YOUR EVERYDAY</p><h2>Little details.<br/><em>Big feelings.</em></h2><p>From the pieces you reach for on repeat to the beauty rituals that make you feel your best — find your kind of everyday.</p><button className="text-link" onClick={()=>jump('Women')}>DISCOVER THE EDIT <ArrowRight size={16}/></button></div></section>
   <section className="shop-section" id="shop"><div className="section-heading"><div><p className="eyebrow">THE MAYALISHA SELECTION</p><h2>Find your <em>favourites.</em></h2></div><span className="result-count">{filtered.length} PIECES</span></div>
    <div className="shop-tools"><div className="tabs">{categories.map(c=><button key={c} className={category===c?'active':''} onClick={()=>setCategory(c)}>{c==='All'?'ALL PIECES':c==='Beauty'?'COSMETICS':c.toUpperCase()}</button>)}</div><label className="sort"><SlidersHorizontal size={15}/><select value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select><ChevronDown size={14}/></label></div>
    <div className="product-grid">{filtered.map(p=><article className="product-card" key={p.id}><div className="product-image"><img src={p.image} alt={p.name} loading="lazy"/>{p.tag&&<span className="product-tag">{p.tag}</span>}<button className={'heart '+(liked.includes(p.id)?'liked':'')} onClick={()=>setLiked(a=>a.includes(p.id)?a.filter(x=>x!==p.id):[...a,p.id])} aria-label="Add to wishlist"><Heart size={17} fill={liked.includes(p.id)?'currentColor':'none'}/></button><button className="quick-add" onClick={()=>add(p)}>ADD TO BAG <Plus size={15}/></button></div><div className="product-info"><div><p>{p.category.toUpperCase()} · {p.type.toUpperCase()}</p><h3>{p.name}</h3></div><div className="price">{money(p.price)}{p.old&&<del>{money(p.old)}</del>}</div></div></article>)}</div>
    {filtered.length===0&&<div className="empty">No pieces found. Try another search.</div>}
    <button className="outline-btn view-all" onClick={()=>{setCategory('All');setQuery('');setSort('featured')}}>VIEW ALL COLLECTIONS <ArrowRight size={16}/></button>
   </section>
   <section className="beauty-banner"><div><p className="eyebrow">A MOMENT FOR YOURSELF</p><h2>Beauty is in<br/><em>the little rituals.</em></h2><p>Make space for the things that make you glow.</p><button className="light-btn" onClick={()=>jump('Beauty')}>SHOP BEAUTY <ArrowRight size={16}/></button></div><img src="https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1200&q=85" alt="Skincare and beauty products"/></section>
   <section className="benefits"><div><Truck/><b>DELIVERY ACROSS PAKISTAN</b><span>We bring your favourites to you.</span></div><div><ShieldCheck/><b>THOUGHTFUL PICKS</b><span>Curated with care, always.</span></div><div><RefreshCw/><b>HERE TO HELP</b><span>Reach us easily on WhatsApp.</span></div></section>
  </main>
  <footer><div className="footer-main"><div><a className="wordmark footer-logo">MAYALISHA<span>FASHION & BEAUTY</span></a><p>For every version of you.</p></div><div><b>EXPLORE</b><button onClick={()=>jump('Women')}>Women's Wear</button><button onClick={()=>jump('Men')}>Men's Wear</button><button onClick={()=>jump('Beauty')}>Cosmetics</button></div><div><b>NEED A HAND?</b><a href={WHATSAPP_URL} target="_blank">WhatsApp us</a><a href="mailto:hello@mayalisha.com">Email us</a></div><div><b>FOLLOW ALONG</b><div className="social"><a href="#" aria-label="Instagram"><Instagram/></a><a href="#" aria-label="Facebook"><Facebook/></a></div></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} MAYALISHA. ALL RIGHTS RESERVED.</span><span>MADE WITH CARE ✳</span></div></footer>
  <a className="whatsapp-float" href={WHATSAPP_URL} target="_blank" rel="noreferrer" aria-label="Chat with MAYALISHA on WhatsApp"><span>Chat with us</span><b>WhatsApp</b></a>
  {notice&&<div className="toast">{notice}</div>}
  {drawer&&<div className="overlay" onClick={()=>setDrawer(false)}><aside className="cart-drawer" onClick={e=>e.stopPropagation()}><div className="drawer-head"><div><p className="eyebrow">YOUR SELECTION</p><h2>Shopping bag <span>({count})</span></h2></div><button className="icon-btn" onClick={()=>setDrawer(false)}><X/></button></div>{cart.length===0?<div className="cart-empty"><ShoppingBag size={35}/><h3>Your bag is waiting.</h3><p>Find something that feels like you.</p><button className="dark-btn" onClick={()=>setDrawer(false)}>CONTINUE SHOPPING</button></div>:<><div className="cart-items">{cart.map(p=><div className="cart-line" key={p.id}><img src={p.image} alt={p.name}/><div className="cart-line-info"><b>{p.name}</b><span>{money(p.price)}</span><div className="qty"><button onClick={()=>qty(p.id,-1)}><Minus size={13}/></button>{p.qty}<button onClick={()=>qty(p.id,1)}><Plus size={13}/></button><button className="remove" onClick={()=>setCart(a=>a.filter(x=>x.id!==p.id))}><Trash2 size={14}/></button></div></div></div>)}</div><div className="cart-foot"><div className="subtotal"><span>Subtotal</span><b>{money(total)}</b></div><small>Delivery charges, if any, will be confirmed with your order.</small><button className="dark-btn checkout" onClick={checkout}>ORDER VIA WHATSAPP <ArrowRight size={16}/></button></div></>}</aside></div>}
 </div>
}
export default App;