// Configuración e inicialización de Firebase
import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: 'AIzaSyCtUHcEsZfo9OXOcRQJZG2oCYe0oH1VzZk',
  authDomain: 'proyecto-final-9c78e.firebaseapp.com',
  projectId: 'proyecto-final-9c78e',
  storageBucket: 'proyecto-final-9c78e.firebasestorage.app',
  messagingSenderId: '725256613803',
  appId: '1:725256613803:web:a8f1a0bde4bcd151156cee',
  measurementId: 'G-7ZX469PSKH',
}

// Inicializa la app de Firebase
const app = initializeApp(firebaseConfig)

// Servicios que usamos en el proyecto
export const auth = getAuth(app)
export const db = getFirestore(app)

export default app
