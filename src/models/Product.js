import db from "../config/firebase.js";

import { collection, getDocs, doc, getDoc, addDoc, deleteDoc } from "firebase/firestore";

const productsCollection = collection(db, "products");

// CRUD - Create, Read, Update, Delete

export const fetchProducts = async () => {
  const snapshot = await getDocs(productsCollection);
  const products = [];
  snapshot.forEach((docSnap) => {
    products.push({ id: docSnap.id, ...docSnap.data() });
  });
  return products;
};

export const getProductById = async (id) => {
  const docRef = doc(db, "products", id);
  const docSnap = await getDoc(docRef);
  if (!docSnap.exists()) return null;
  return { id: docSnap.id, ...docSnap.data() };
};

export const createProductModel = async (data) => {
  const docRef = await addDoc(productsCollection, data);
  return { id: docRef.id, ...data };
};

export const deleteProductModel = async (id) => {
  const docRef = doc(db, "products", id);
  await deleteDoc(docRef);
  return true;
};
