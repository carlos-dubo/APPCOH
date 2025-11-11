import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore'; // ← Agregar esta importación

//----------configuracion BD para usuarios ----------
export const firebaseConfig = {
  apiKey: "AIzaSyCn1he0FgG2CbQb8dysMiWN0kqxQZ0mCpQ",
  authDomain: "proyecto1-9c564.firebaseapp.com",
  projectId: "proyecto1-9c564",
  storageBucket: "proyecto1-9c564.firebasestorage.app",
  messagingSenderId: "382183795837",
  appId: "1:382183795837:web:f3e6b32b4852d9986cd514",
  measurementId: "G-JEX4NMR93F"
};
//___________________________________________________

// --------Configuracion BD para carreras------------
export const firebaseConfigCarreras={
  apiKey: "AIzaSyDcX_bVw9Ar0A5u9D6z5eMcz-Vkp6yvNWI",
  authDomain: "jefe-departamento.firebaseapp.com",
  databaseURL: "https://jefe-departamento-default-rtdb.firebaseio.com",
  projectId: "jefe-departamento",
  storageBucket: "jefe-departamento.firebasestorage.app",
  messagingSenderId: "765971545627",
  appId: "1:765971545627:web:081320edff02288e5382be"
};
//__________________________________________________

// Verificar si ya existe la app por defecto
let appLogin;
let appCarreras;

try {
  // Solo inicializar si no existe
  appLogin = initializeApp(firebaseConfig, 'Encuestas');
} catch (error) {
  // Si ya existe, obtener la instancia existente
  applogin = getApp('Encuestas');
}

try {
  appCarreras = initializeApp(firebaseConfigCarreras, 'CarreraFEHDME');
} catch (error) {
  appCarreras = getApp('CarreraFEHDME');
}

// Exportar servicios
export const auth = getAuth(appLogin);
export const dbEncuestas = getFirestore(appLogin);
export const dbCarreras = getFirestore(appCarreras);