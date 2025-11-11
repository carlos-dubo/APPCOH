import { doc, setDoc } from 'firebase/firestore';
import { dbEncuestas } from '../../BD/bd'; // Ajusta la ruta según tu estructura

/*
 * Guarda los datos del usuario en Firestore
 * @param {string} userId - ID del usuario de Firebase Auth
 * @param {object} userData - Datos del formulario de registro
 * @returns {Promise<boolean>} - True si se guardó correctamente
 */
export const guardarUsuarioEnFirestore = async (userId, userData,docuemento) => {
  try {
    // Validar que tenemos DNI (será el ID del documento)
    if (!userData.dni) {
      throw new Error('El DNI es requerido para guardar en Firestore');
    }

    // Usar el DNI como ID del documento
    const documentoId = userData.dni.toString().trim();
    
    // Crear referencia al documento en la colección "Usuarios"
    const usuarioRef = doc(dbEncuestas, docuemento, documentoId);
    
    // Preparar los datos para Firestore (excluir contraseñas por seguridad)
    const { contraseña, confirmarContraseña, ...datosSeguros } = userData;
    
    // Datos que se guardarán en Firestore
    const datosFirestore = {
      ...datosSeguros,
      userId: userId, // ID de Firebase Auth
      rol: 'usuario',
      fechaCreacion: new Date(), // Fecha de creación
      fechaActualizacion: new Date() // Fecha de última actualización
    };

    // Guardar en Firestore
    await setDoc(usuarioRef, datosFirestore);
    
    console.log('✅ Datos del usuario guardados en Firestore con ID:', documentoId);
    return true;
  } catch (error) {
    console.error('❌ Error al guardar datos en Firestore:', error);
    throw error;
  }
};

/*
 * Valida los datos del formulario antes de guardar
 * @param {object} formData - Datos del formulario
 * @returns {object} - Objeto con {valido: boolean, mensaje: string}
 */
export const validarDatosUsuario = (formData) => {
  const {
    nombre, apellido, email, contraseña, confirmarContraseña, 
    dni, tipo_de_sangre, fecha_de_nacimiento, lugar_de_residencia
  } = formData;

  // Validación de campos obligatorios
  const camposObligatorios = [
    { campo: nombre, mensaje: "El nombre es obligatorio" },
    { campo: apellido, mensaje: "El apellido es obligatorio" },
    { campo: email, mensaje: "El correo electrónico es obligatorio" },
    { campo: contraseña, mensaje: "La contraseña es obligatoria" },
    { campo: confirmarContraseña, mensaje: "Confirmar contraseña es obligatorio" },
    { campo: dni, mensaje: "El DNI es obligatorio" },
    { campo: tipo_de_sangre, mensaje: "El tipo de sangre es obligatorio" },
    { campo: fecha_de_nacimiento, mensaje: "La fecha de nacimiento es obligatoria" },
    { campo: lugar_de_residencia, mensaje: "El lugar de residencia es obligatorio" }
  ];

  const campoFaltante = camposObligatorios.find(v => !v.campo || !v.campo.toString().trim());
  if (campoFaltante) {
    return { valido: false, mensaje: campoFaltante.mensaje };
  }

  // Validaciones de formato
  if (contraseña !== confirmarContraseña) {
    return { valido: false, mensaje: "Las contraseñas no coinciden" };
  }

  if (contraseña.length < 6) {
    return { valido: false, mensaje: "La contraseña debe tener al menos 6 caracteres" };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { valido: false, mensaje: "Por favor ingresa un correo electrónico válido" };
  }

  if (dni && !/^\d+$/.test(dni)) {
    return { valido: false, mensaje: "El DNI debe contener solo números" };
  }

  return { valido: true, mensaje: "Datos válidos" };
};