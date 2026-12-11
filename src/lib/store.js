import {
  addDoc, collection, deleteDoc, doc, getDocs, onSnapshot, orderBy, query,
  serverTimestamp, setDoc, updateDoc
} from 'firebase/firestore';
import { deleteObject, getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { db, storage } from './firebase';

const requireFirebase = () => {
  if (!db || !storage) throw new Error('Firebase is not configured. Add the VITE_FIREBASE_* values first.');
};

export function watchProducts(callback, onError = console.error) {
  requireFirebase();
  return onSnapshot(query(collection(db, 'products'), orderBy('createdAt', 'desc')), (snap) => {
    callback(snap.docs.map((item) => ({ id: item.id, ...item.data() })));
  }, onError);
}
export function watchBanners(callback, onError = console.error) {
  requireFirebase();
  return onSnapshot(query(collection(db, 'banners'), orderBy('order', 'asc')), (snap) => {
    callback(snap.docs.map((item) => ({ id: item.id, ...item.data() })));
  }, onError);
}
export function watchOrders(callback, onError = console.error) {
  requireFirebase();
  return onSnapshot(query(collection(db, 'orders'), orderBy('createdAt', 'desc')), (snap) => {
    callback(snap.docs.map((item) => ({ id: item.id, ...item.data() })));
  }, onError);
}
async function uploadImages(files, folder) {
  requireFirebase();
  const urls = [];
  for (const [index, file] of files.entries()) {
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '-');
    const path = `${folder}/${Date.now()}-${index}-${safeName}`;
    const objectRef = ref(storage, path);
    await uploadBytes(objectRef, file, { contentType: file.type });
    urls.push({ url: await getDownloadURL(objectRef), path });
  }
  return urls;
}
export async function saveProduct(product, id, imageFiles = []) {
  requireFirebase();
  const uploaded = await uploadImages(imageFiles, 'products');
  const images = [...(product.images || []), ...uploaded.map((item) => item.url)].slice(0, 5);
  const payload = { ...product, images, image: images[0] || product.image || '', updatedAt: serverTimestamp() };
  if (id) await updateDoc(doc(db, 'products', String(id)), payload);
  else await addDoc(collection(db, 'products'), { ...payload, createdAt: serverTimestamp() });
}
export async function removeProduct(id) {
  requireFirebase();
  await deleteDoc(doc(db, 'products', String(id)));
}
export async function saveBanner(banner, id, imageFile) {
  requireFirebase();
  let image = banner.image || '';
  if (imageFile) image = (await uploadImages([imageFile], 'banners'))[0].url;
  const payload = { ...banner, image, updatedAt: serverTimestamp() };
  if (id) await updateDoc(doc(db, 'banners', String(id)), payload);
  else await addDoc(collection(db, 'banners'), { ...payload, createdAt: serverTimestamp(), order: Date.now() });
}
export async function removeBanner(id) {
  requireFirebase();
  await deleteDoc(doc(db, 'banners', String(id)));
}
export async function createOrder(order) {
  requireFirebase();
  const result = await addDoc(collection(db, 'orders'), { ...order, createdAt: serverTimestamp(), status: 'Pending' });
  return result.id;
}
export async function updateOrderStatus(id, status) {
  requireFirebase();
  await updateDoc(doc(db, 'orders', String(id)), { status, updatedAt: serverTimestamp() });
}
export async function getAdminProfile(uid) {
  requireFirebase();
  const snap = await getDocs(query(collection(db, 'admins')));
  return snap.docs.some((item) => item.id === uid && item.data()?.role === 'admin');
}
