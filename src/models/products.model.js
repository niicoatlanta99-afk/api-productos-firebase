import { db } from '../config/firebase.js';
import {
  collection,
  getDocs,
  getDoc,
  addDoc,
  deleteDoc,
  updateDoc,
  doc
} from 'firebase/firestore';

const productsCollection = collection(db, 'products');

// Obtener todos los documentos de la colección 'products'
export const getAllProductsModel = async () => {
  const snapshot = await getDocs(productsCollection);
  return snapshot.docs.map((docItem) => ({
    id: docItem.id,
    ...docItem.data()
  }));
};

// Obtener un producto por su ID
export const getProductByIdModel = async (id) => {
  const docRef = doc(db, 'products', id);
  const docSnap = await getDoc(docRef);

  if (!docSnap.exists()) {
    return null;
  }

  return {
    id: docSnap.id,
    ...docSnap.data()
  };
};

// Crear un nuevo producto en Firestore
export const createProductModel = async (productData) => {
  const docRef = await addDoc(productsCollection, productData);
  return {
    id: docRef.id,
    ...productData
  };
};

// Actualizar un producto existente por ID
export const updateProductModel = async (id, productData) => {
  const docRef = doc(db, 'products', id);
  const docSnap = await getDoc(docRef);

  if (!docSnap.exists()) {
    return null;
  }

  await updateDoc(docRef, productData);
  return {
    id,
    ...docSnap.data(),
    ...productData
  };
};

// Eliminar un producto por su ID
export const deleteProductModel = async (id) => {
  const docRef = doc(db, 'products', id);
  const docSnap = await getDoc(docRef);

  if (!docSnap.exists()) {
    return false;
  }

  await deleteDoc(docRef);
  return true;
};