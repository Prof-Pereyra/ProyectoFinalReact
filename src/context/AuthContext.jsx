import { createContext, useContext, useEffect, useState } from 'react'
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from 'firebase/auth'
import { auth } from '../firebase/config'

const AuthContext = createContext()

export const useAuth = () => useContext(AuthContext)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Registro con email y contraseña
  const register = async (email, password, nombre) => {
    const { user } = await createUserWithEmailAndPassword(auth, email, password)
    if (nombre) {
      await updateProfile(user, { displayName: nombre })
      // Refleja el nombre en el estado local sin esperar al próximo listener
      setUser({ ...user, displayName: nombre })
    }
    return user
  }

  // Inicio de sesión
  const login = (email, password) =>
    signInWithEmailAndPassword(auth, email, password)

  // Cierre de sesión
  const logout = () => signOut(auth)

  // Escucha los cambios de autenticación (login/logout/refresh)
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
      setLoading(false)
    })
    return unsubscribe
  }, [])

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        loading,
        register,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export default AuthContext
