import {
  addDoc, collection, deleteDoc, doc, getDoc, getDocs, onSnapshot,
  serverTimestamp, setDoc, updateDoc, writeBatch, query, where
} from 'firebase/firestore';
import { db } from './firebase';

const requireDb = () => {
  if (!db) throw new Error('Firebase is not configured. Add the VITE_FIREBASE_* values first.');
};

export function watchProducts(callback, onError = console.error) {
  requireDb();
  return onSnapshot(collection(db, 'products'), (snap) => {
    callback(snap.docs.map((item) => ({ id: item.id, ...item.data() })));
  }, onError);
}
export function watchBanners(callback, onError = console.error) {
  requireDb();
  return onSnapshot(collection(db, 'banners'), (snap) => {
    callback(snap.docs.map((item) => ({ id: item.id, ...item.data() })).sort((a, b) => Number(a.order || 0) - Number(b.order || 0)));
  }, onError);
}
export function watchOrders(callback, onError = console.error) {
  requireDb();
  return onSnapshot(collection(db, 'orders'), (snap) => {
    callback(snap.docs.map((item) => ({ id: item.id, ...item.data() })).sort((a, b) => String(b.date || '').localeCompare(String(a.date || ''))));
  }, onError);
}
export async function saveProduct(product, id) {
  requireDb();
  const productId = String(id || product.id || Date.now());
  const images = (product.images || [product.image]).filter((url) => typeof url === 'string' && /^https:\/\//i.test(url)).slice(0, 5);
  if (!images.length) throw new Error('Please upload at least one image to Cloudinary or provide an HTTPS image URL.');
  const payload = { ...product, id: productId, images, image: images[0], updatedAt: serverTimestamp() };
  await setDoc(doc(db, 'products', productId), { ...payload, createdAt: serverTimestamp() }, { merge: true });
}
export async function removeProduct(id) {
  requireDb();
  await deleteDoc(doc(db, 'products', String(id)));
}
export async function saveBanner(banner, id) {
  requireDb();
  if (!/^https:\/\//i.test(banner.image || '')) throw new Error('Please upload a banner to Cloudinary or provide an HTTPS image URL.');
  const bannerId = String(id || banner.id || `banner-${Date.now()}`);
  await setDoc(doc(db, 'banners', bannerId), { ...banner, id: bannerId, order: Number(banner.order || Date.now()), updatedAt: serverTimestamp(), createdAt: serverTimestamp() }, { merge: true });
}
export async function removeBanner(id) {
  requireDb();
  await deleteDoc(doc(db, 'banners', String(id)));
}
const makeTrackingCode = () => {
  const date = new Date();
  const stamp = date.getFullYear() + String(date.getMonth()+1).padStart(2,'0') + String(date.getDate()).padStart(2,'0');
  const token = Math.random().toString(36).slice(2,7).toUpperCase();
  return `MAY-${stamp}-${token}`;
};
export async function createOrder(order) {
  requireDb();
  const batch = writeBatch(db);
  const orderRef = doc(collection(db, 'orders'));
  const trackingId = makeTrackingCode();
  const date = new Date().toISOString();
  const status = 'Order Received';
  const safeItems = (order.items || []).map((item) => ({
    name: String(item.name || 'Product').slice(0,120),
    qty: Math.max(1, Number(item.qty || 1)),
    price: Number(item.price || 0),
    image: /^https:\/\//i.test(item.image || '') ? item.image : ''
  }));
  batch.set(orderRef, { ...order, trackingId, date, createdAt: serverTimestamp(), status });
  batch.set(doc(db, 'orderTracking', trackingId), {
    trackingId, orderId: orderRef.id, date, status,
    items: safeItems, total: Number(order.total || 0),
    courier: '', courierTrackingNumber: '', timeline: [{ status, at: date }],
    updatedAt: serverTimestamp()
  });
  await batch.commit();
  return { orderId: orderRef.id, trackingId };
}
export async function updateOrderStatus(id, status, courier = '', courierTrackingNumber = '') {
  requireDb();
  const orderRef = doc(db, 'orders', String(id));
  const snap = await getDoc(orderRef);
  if (!snap.exists()) throw new Error('Order not found.');
  const order = snap.data();
  const trackingId = order.trackingId;
  const batch = writeBatch(db);
  batch.update(orderRef, { status, courier, courierTrackingNumber, updatedAt: serverTimestamp() });
  if (trackingId) {
    const trackingRef = doc(db, 'orderTracking', trackingId);
    const trackingSnap = await getDoc(trackingRef);
    if (trackingSnap.exists()) {
      const old = trackingSnap.data();
      const timeline = old.status === status ? (old.timeline || []) : [...(old.timeline || []), { status, at: new Date().toISOString() }];
      batch.update(trackingRef, { status, courier, courierTrackingNumber, timeline, updatedAt: serverTimestamp() });
    }
  }
  await batch.commit();
}
export async function getOrderTracking(trackingId) {
  requireDb();
  const code = String(trackingId || '').trim().toUpperCase();
  if (!/^MAY-\d{8}-[A-Z0-9]{5}$/.test(code)) return null;
  const snap = await getDoc(doc(db, 'orderTracking', code));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}
export function watchApprovedReviews(callback, onError = console.error) {
  requireDb();
  return onSnapshot(query(collection(db, 'reviews'), where('status', '==', 'Approved')), (snap) => {
    callback(snap.docs.map((item) => ({ id: item.id, ...item.data() })).sort((a,b) => String(b.date||'').localeCompare(String(a.date||''))));
  }, onError);
}
export function watchReviews(callback, onError = console.error) {
  requireDb();
  return onSnapshot(collection(db, 'reviews'), (snap) => {
    callback(snap.docs.map((item) => ({ id: item.id, ...item.data() })).sort((a,b) => String(b.date||'').localeCompare(String(a.date||''))));
  }, onError);
}
export async function submitReview({ name, rating, text }) {
  requireDb();
  const cleanName = String(name || '').trim().slice(0,60);
  const cleanText = String(text || '').trim().slice(0,1000);
  const score = Number(rating);
  if (!cleanName || cleanName.length < 2 || !cleanText || cleanText.length < 8 || !Number.isInteger(score) || score < 1 || score > 5) {
    throw new Error('Enter your name, a 1–5 star rating and a review of at least 8 characters.');
  }
  await addDoc(collection(db, 'reviews'), {
    name: cleanName, rating: score, text: cleanText, status: 'Pending',
    reply: '', date: new Date().toISOString(), createdAt: serverTimestamp()
  });
}
export async function moderateReview(id, status, reply = '') {
  requireDb();
  await updateDoc(doc(db, 'reviews', String(id)), {
    status, reply: String(reply || '').trim().slice(0,1000), updatedAt: serverTimestamp()
  });
}
export async function deleteReview(id) {
  requireDb();
  await deleteDoc(doc(db, 'reviews', String(id)));
}
export async function getAdminProfile(uid) {
  requireDb();
  const snap = await getDoc(doc(db, 'admins', uid));
  return snap.exists() && snap.data()?.role === 'admin';
}
export async function seedStoreIfEmpty(products, banners) {
  requireDb();
  const [productSnap, bannerSnap] = await Promise.all([getDocs(collection(db, 'products')), getDocs(collection(db, 'banners'))]);
  if (productSnap.empty) {
    for (const product of products) {
      const id = String(product.id || Date.now());
      const images = (product.images || [product.image]).filter((url) => typeof url === 'string' && /^https:\/\//i.test(url)).slice(0, 5);
      if (!images.length) continue;
      await setDoc(doc(db, 'products', id), { ...product, id, images, image: images[0], createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
    }
  }
  if (bannerSnap.empty) {
    for (const [index, banner] of banners.entries()) {
      if (!/^https:\/\//i.test(banner.image || '')) continue;
      const id = String(banner.id || `banner-${index}`);
      await setDoc(doc(db, 'banners', id), { ...banner, id, order: index, createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
    }
  }
}

export function watchFooterSettings(callback, onError = console.error) {
  requireDb();
  return onSnapshot(doc(db, 'siteSettings', 'footer'), (snap) => callback(snap.exists() ? snap.data() : {}), onError);
}
export async function saveFooterSettings(settings) {
  requireDb();
  await setDoc(doc(db, 'siteSettings', 'footer'), { ...settings, updatedAt: serverTimestamp() }, { merge: true });
}

export function watchContentPages(callback, onError = console.error) {
  requireDb();
  return onSnapshot(doc(db, 'siteSettings', 'contentPages'), (snap) => callback(snap.exists() ? (snap.data().pages || {}) : {}), onError);
}
export async function saveContentPages(pages) {
  requireDb();
  await setDoc(doc(db, 'siteSettings', 'contentPages'), { pages, updatedAt: serverTimestamp() }, { merge: true });
}
