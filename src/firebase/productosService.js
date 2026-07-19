// Servicio de acceso a la colección "productos" en Firestore (CRUD)
import {
  collection,
  getDocs,
  getDoc,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
} from 'firebase/firestore'
import { db } from './config'

const productosRef = collection(db, 'productos')

// Normaliza un documento de Firestore al shape que usa la app
const mapDoc = (d) => ({ id: d.id, ...d.data() })

// READ: todos los productos
export const getProductos = async () => {
  const snapshot = await getDocs(productosRef)
  return snapshot.docs.map(mapDoc)
}

// READ: un producto por id
export const getProductoById = async (id) => {
  const snap = await getDoc(doc(db, 'productos', id))
  return snap.exists() ? mapDoc(snap) : null
}

// CREATE: agrega un producto y devuelve su id generado
export const addProducto = async (producto) => {
  const ref = await addDoc(productosRef, producto)
  return { id: ref.id, ...producto }
}

// UPDATE: actualiza los campos de un producto existente
export const updateProducto = async (id, cambios) => {
  await updateDoc(doc(db, 'productos', id), cambios)
}

// DELETE: elimina un producto
export const deleteProducto = async (id) => {
  await deleteDoc(doc(db, 'productos', id))
}
