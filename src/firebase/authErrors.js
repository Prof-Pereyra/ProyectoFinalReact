// Traduce los códigos de error de Firebase Auth a mensajes claros en español
const mensajes = {
  'auth/email-already-in-use': 'Ese correo ya está registrado.',
  'auth/invalid-email': 'El correo electrónico no es válido.',
  'auth/weak-password': 'La contraseña debe tener al menos 6 caracteres.',
  'auth/operation-not-allowed':
    'El inicio con correo/contraseña no está habilitado en Firebase. Activalo en Authentication → Sign-in method.',
  'auth/admin-restricted-operation': 'Operación no permitida por la configuración de Firebase.',
  'auth/user-not-found': 'No existe una cuenta con ese correo.',
  'auth/wrong-password': 'La contraseña es incorrecta.',
  'auth/invalid-credential': 'Correo o contraseña incorrectos.',
  'auth/too-many-requests': 'Demasiados intentos. Probá de nuevo más tarde.',
  'auth/network-request-failed': 'Error de conexión. Revisá tu internet.',
}

export const getAuthErrorMessage = (code) =>
  mensajes[code] || 'Ocurrió un error. Intentá nuevamente.'
