// Demo catalogue for layout and category testing only.
// Product names, prices and stock below are placeholders; replace with owner-approved inventory before launch.
// Fashion imagery: free-to-use Pexels photos depicting Pakistani models and traditional attire.
// Brand filters are prepared for verified genuine stock only. Inspiration is not represented as branded merchandise.
const womenOne='https://images.pexels.com/photos/31874456/pexels-photo-31874456/free-photo-of-elegant-pakistani-fashion-model-in-traditional-attire.jpeg?auto=compress&dpr=1&h=750&w=1260';
const womenTwo='https://images.pexels.com/photos/29413534/pexels-photo-29413534/free-photo-of-elegant-pakistani-model-in-traditional-dress.jpeg?auto=compress&dpr=1&h=750&w=1260';
const womenThree='https://images.pexels.com/photos/31874433/pexels-photo-31874433/free-photo-of-elegant-pakistani-fashion-shoot-in-lahore.jpeg?auto=compress&cs=tinysrgb&dpr=1&h=750&w=1260';
const menOne='https://images.pexels.com/photos/35565657/pexels-photo-35565657/free-photo-of-pakistani-man-in-traditional-shalwar-kameez.jpeg?auto=compress&dpr=1&h=750&w=1260';
const menTwo='https://images.pexels.com/photos/35565656/pexels-photo-35565656/free-photo-of-stylish-pakistani-man-in-traditional-attire.jpeg?auto=compress&dpr=1&h=750&w=1260';
export const products = [
 {id:101,name:'Embroidered 3-Piece Lawn Suit',category:'For Women',type:'Embroidered',brand:'MAYALISHA Studio',styleInspiredBy:'Gul Ahmed',color:'Emerald',price:6490,old:7290,tag:'PAKISTANI EDIT',tone:'rose',stock:8,sizes:['S','M','L','XL'],description:'MAYALISHA style inspiration: a graceful embroidered lawn look with a matching dupatta. Demo listing; confirm fabric, measurements and stock before launch.',image:womenOne},
 {id:102,name:'Classic Printed 3-Piece Suit',category:'For Women',type:'Unstitched',brand:'MAYALISHA Studio',styleInspiredBy:'Khaadi',color:'Blue',price:4290,old:null,tag:'UNSTITCHED',tone:'blue',stock:12,sizes:['3-Piece'],description:'A colourful Pakistani lawn-inspired three-piece fabric set. Style inspiration only; not represented as an official Khaadi product.',image:womenTwo},
 {id:103,name:'Elegant Festive Eastern Suit',category:'For Women',type:'Pret',brand:'MAYALISHA Studio',styleInspiredBy:'Sapphire',color:'Ivory',price:8990,old:9990,tag:'FESTIVE EDIT',tone:'cream',stock:5,sizes:['S','M','L'],description:'An elegant eastern-wear look with refined detailing, inspired by contemporary Pakistani formal fashion. Demo listing.',image:womenThree},
 {id:104,name:'Everyday Cotton 2-Piece Suit',category:'For Women',type:'Stitched Suits',brand:'MAYALISHA Studio',styleInspiredBy:'Alkaram Studio',color:'Sand',price:3890,old:null,tag:'EVERYDAY',tone:'sand',stock:10,sizes:['S','M','L','XL'],description:'A comfortable Pakistani cotton suit concept for everyday wear. Style inspiration only; not an official Alkaram product.',image:womenOne},
 {id:105,name:'Men Classic Shalwar Kameez',category:'For Men',type:'Pret',brand:'MAYALISHA Men',color:'Off White',price:4990,old:5590,tag:'PAKISTANI EDIT',tone:'sand',stock:9,sizes:['S','M','L','XL'],description:'A classic men’s eastern look in a clean traditional silhouette. Demo listing; fabric and fit require owner confirmation.',image:menOne},
 {id:106,name:'Men Premium Kurta',category:'For Men',type:'Pret',brand:'MAYALISHA Men',styleInspiredBy:'J.',color:'Charcoal',price:3290,old:null,tag:'NEW',tone:'olive',stock:14,sizes:['S','M','L','XL'],description:'A refined kurta concept inspired by Pakistani menswear. Style inspiration only; not represented as an official J. product.',image:menTwo},
 {id:107,name:'Men Waistcoat & Kurta Look',category:'For Men',type:'Unstitched',brand:'MAYALISHA Men',color:'Olive',price:6990,old:null,tag:'OCCASION WEAR',tone:'olive',stock:6,sizes:['M','L','XL'],description:'A traditional occasion-wear combination with kurta and waistcoat styling. Demo listing.',image:menOne},

];

export const categories = ['All','For Men','For Women','Fashion Accessories'];
