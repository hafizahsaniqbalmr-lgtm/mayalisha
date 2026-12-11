import {
  addDoc, collection, deleteDoc, doc, getDoc, getDocs, onSnapshot,
  serverTimestamp, setDoc, updateDoc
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
  if (!images.length) throw new Error('Please use at least one HTTPS image URL. Direct image uploads need image hosting configuration.');
  const payload = { ...product, id: productId, images, image: images[0], updatedAt: serverTimestamp() };
  await setDoc(doc(db, 'products', productId), { ...payload, createdAt: serverTimestamp() }, { merge: true });
}
export async function removeProduct(id) {
  requireDb();
  await deleteDoc(doc(db, 'products', String(id)));
}
export async function saveBanner(banner, id) {
  requireDb();
  if (!/^https:\/\//i.test(banner.image || '')) throw new Error('Please use an HTTPS banner image URL. Direct image uploads need image hosting configuration.');
  const bannerId = String(id || banner.id || `banner-${Date.now()}`);
  await setDoc(doc(db, 'banners', bannerId), { ...banner, id: bannerId, order: Number(banner.order || Date.now()), updatedAt: serverTimestamp(), createdAt: serverTimestamp() }, { merge: true });
}
export async function removeBanner(id) {
  requireDb();
  await deleteDoc(doc(db, 'banners', String(id)));
}
export async function createOrder(order) {
  requireDb();
  const result = await addDoc(collection(db, 'orders'), { ...order, date: new Date().toISOString(), createdAt: serverTimestamp(), status: 'Pending' });
  return result.id;
}
export async function updateOrderStatus(id, status) {
  requireDb();
  await updateDoc(doc(db, 'orders', String(id)), { status, updatedAt: serverTimestamp() });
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
