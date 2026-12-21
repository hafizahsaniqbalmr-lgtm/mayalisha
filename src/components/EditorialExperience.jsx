import React, { useEffect, useRef } from 'react';
import { ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react';

const collections = [
  {eyebrow:'THE EASTERN EDIT',title:'Tradition,\nreimagined.',label:'WOMEN’S WEAR',image:'https://images.pexels.com/photos/31874456/pexels-photo-31874456/free-photo-of-elegant-pakistani-fashion-model-in-traditional-attire.jpeg?auto=compress&dpr=1&h=1000&w=900',category:'For Women'},
  {eyebrow:'THE MODERN MAN',title:'Everyday\neffortless.',label:'MENSWEAR',image:'https://images.pexels.com/photos/35565657/pexels-photo-35565657/free-photo-of-pakistani-man-in-traditional-shalwar-kameez.jpeg?auto=compress&dpr=1&h=1000&w=900',category:'For Men'},
  {eyebrow:'THE FINISHING TOUCH',title:'Little things.\nBig feeling.',label:'ACCESSORIES',image:'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1000&q=90',category:'Fashion Accessories'}
];

export default function EditorialExperience({products=[],onCategory,onOpenProduct}) {
  const womenProduct=products.find(p=>p.category==='For Women'&&p.image);
  const menProduct=products.find(p=>p.category==='For Men'&&p.image);
  const accessoryProduct=products.find(p=>p.category==='Fashion Accessories'&&p.image);
  const featuredClothingProduct=womenProduct||menProduct;
  const collectionImages=[womenProduct?.image||collections[0].image,menProduct?.image||collections[1].image,accessoryProduct?.image||collections[2].image];
  const rootRef=useRef(null);
  useEffect(()=>{
    const root=rootRef.current;
    if(!root)return;
    const targets=root.querySelectorAll('.mx-intro,.mx-collections,.mx-feature,.mx-best,.mx-manifesto,.mx-collection,.mx-pick,.mx-feature-image,.mx-manifesto-image');
    targets.forEach((node,index)=>{node.classList.add('mx-motion-ready');node.style.setProperty('--mx-delay',(index%4)*110+'ms');});
    if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){targets.forEach(node=>node.classList.add('mx-motion-in'));return;}
    const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('mx-motion-in');observer.unobserve(entry.target);}});},{threshold:0.14,rootMargin:'0px 0px -45px 0px'});
    targets.forEach(node=>observer.observe(node));
    return()=>observer.disconnect();
  },[]);
  const picks=[...products.filter(p=>p.category==='For Women'),...products.filter(p=>p.category==='For Men'),...products.filter(p=>p.category==='Fashion Accessories')].slice(0,4);
  return <div className="editorial-experience" ref={rootRef}>
    <section className="mx-marquee" aria-label="MAYALISHA store highlights"><div className="mx-marquee-track"><span>THE ART OF EVERYDAY STYLE ✳</span><span>MADE TO BE YOURS ✳</span><span>FASHION · BEAUTY · LIVING ✳</span><span>THE ART OF EVERYDAY STYLE ✳</span><span>MADE TO BE YOURS ✳</span></div></section>
    <section className="mx-intro"><div><span className="mx-kicker"><Sparkles size={13}/> THE MAYALISHA POINT OF VIEW</span><h2>Style is personal.<br/><em>Make it yours.</em></h2></div><p>Discover a considered edit of eastern wear, modern essentials and little details that make every look feel like you.</p></section>
    <section className="mx-collections"><div className="mx-section-head"><div><span className="mx-kicker">CURATED FOR EVERY YOU</span><h2>Find your <em>kind of beautiful.</em></h2></div><button onClick={()=>onCategory('All')}>VIEW ALL COLLECTIONS <ArrowUpRight size={15}/></button></div><div className="mx-collection-grid">
      {collections.map((item,i)=><button className={'mx-collection mx-collection-'+i} key={item.label} onClick={()=>onCategory(item.category)}><img src={collectionImages[i]} alt={item.label} loading="lazy"/><span className="mx-collection-shade"/><span className="mx-collection-copy"><small>{item.eyebrow}</small><b>{item.title.split('\n').map((line,j)=><React.Fragment key={j}>{j>0&&<br/>}{line}</React.Fragment>)}</b><i>{item.label} <ArrowUpRight size={15}/></i></span></button>)}
    </div></section>
    <section className="mx-feature">
      <div className="mx-feature-image"><img src={featuredClothingProduct?.image||collections[0].image} alt={featuredClothingProduct?.name||"MAYALISHA clothing collection"} loading="lazy"/><span>{featuredClothingProduct?.name||"THE NEW EASTERN CLASSIC"}</span></div>
      <div className="mx-feature-copy"><span className="mx-kicker">A LITTLE MORE YOU</span><h2>Wear the<br/><em>feeling.</em></h2><p>From everyday favourites to moments worth dressing up for, explore pieces that bring confidence to your own expression.</p><button onClick={()=>onCategory('For Women')}>EXPLORE THE EDIT <ArrowRight size={16}/></button><small>01 — 03&nbsp;&nbsp; / &nbsp;&nbsp;THE MAYALISHA EDIT</small></div>
    </section>
    <section className="mx-best"><div className="mx-section-head"><div><span className="mx-kicker">THE PIECES TO KNOW</span><h2>Picked with <em>love.</em></h2></div><button onClick={()=>onCategory('All')}>SHOP ALL PIECES <ArrowUpRight size={15}/></button></div>
      {picks.length>0?<div className="mx-picks">{picks.map((p,i)=><button className="mx-pick" key={p.id} onClick={()=>onOpenProduct(p)}><span className="mx-pick-image"><img src={p.image} alt={p.name} loading="lazy"/><i>0{i+1}</i><b>DISCOVER <ArrowUpRight size={14}/></b></span><span className="mx-pick-meta"><small>{p.category||'THE MAYALISHA EDIT'}</small><strong>{p.name}</strong><span>PKR {Number(p.price||0).toLocaleString('en-PK')}</span></span></button>)}</div>:<p className="mx-empty">New favourites are being curated. Explore all collections below.</p>}
    </section>
    <section className="mx-manifesto"><div className="mx-manifesto-image"><img src={featuredClothingProduct?.image||collections[0].image} alt={featuredClothingProduct?.name||"MAYALISHA fashion edit"} loading="lazy"/></div><div><span className="mx-kicker">MORE THAN A LOOK</span><h2>Your style.<br/><em>Your story.</em></h2><p>Not made to fit in. Curated to feel right. Welcome to MAYALISHA STORE.</p><button onClick={()=>onCategory('For Women')}>FIND YOUR NEXT FAVOURITE <ArrowRight size={16}/></button></div></section>
  </div>;
}
