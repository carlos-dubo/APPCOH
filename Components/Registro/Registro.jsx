import React from "react";
import { Image, Text, StyleSheet, View, ScrollView, TouchableOpacity, TextInput, Alert } from "react-native";
import { BlurView } from "expo-blur";
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
//import { initializeApp } from "firebase/app";
//import { firebaseConfig } from "../../BD/bd";
import { useNavigation } from "@react-navigation/native";
import { auth } from "../../BD/bd";


//---------------FORMULARIO---------------
import AuthLayout from "../Formulario/AuthForm";
import FormInput from "../Formulario/input_form";
import FormButton from "../Formulario/FormButoon";
import react from "react";


import { guardarUsuarioEnFirestore, validarDatosUsuario } from '../Guardar/Guardar_firebase'

//const img_backgraunt =  fondo
//'https://cmsudi.udelistmo.edu/sites/default/files/styles/large/public/2022-07/que-es-ciencia-politica.png?itok=eDYh5j8V'
export default function Registro() {
    // ----------------------
    const [formData, setFormData] = React.useState({
        nombre: '',
        apellido: '',
        email: '',
        Numero_telefono: '',
        contraseña: '',
        confirmarContraseña: '',
        dni: '',
        tipo_de_sangre: '',
        Numero_pasaporte: '',
        fecha_de_nacimiento: '',
        Numero_federado: '',
        lugar_de_residencia: '',
        
    });
    const [loading, setLoading] = React.useState(false);
    const navigation = useNavigation();
    // En Register/register.jsx, después de las importaciones
    
    //____________________________________________
    //-------------Inicializaciin BD----------------
//    const app = initializeApp(firebaseConfig);
//    const auth = getAuth(app);
    //_____________________________________________

    //---------------Funcion para gestionar input-----------------
    const handleInputChange = (field, value) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    //--------------------------Crear Usuarios---------------------
    const handleCrearUsuario = async () => {
        const {
            nombre, apellido, email, Numero_telefono, contraseña,
            confirmarContraseña, dni, tipo_de_sangre, Numero_pasaporte,
            fecha_de_nacimiento, Numero_federado, lugar_de_residencia
        } = formData;

        // Validación con mensajes específicos para cada campo obligatorio
        // 1. Validar datos usando el servicio
        const validacion = validarDatosUsuario(formData);
        if (!validacion.valido) {
            Alert.alert("Error de validación", validacion.mensaje);
            return;
        }


        setLoading(true);
        try {
            // 2. Crear autentificacion en firebase

            const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.contraseña);
            const user = userCredential.user;
            const documento = 'users'
            // Aquí podrías guardar los datos adicionales en Firestore si quieres
            // await guardarDatosUsuarioAdicionales(userCredential.user.uid, formData);
            // 3. Guardar los datos de los usuarios 
            await guardarUsuarioEnFirestore(user.uid, formData, documento)
            Alert.alert(
                "¡Cuenta creada!",
                "Tu cuenta ha sido creada exitosamente.",
                [{
                    text: "OK",
                    onPress: () => navigation.navigate('Login')
                }]
            );
        } catch (error) {
            let mensajeError = "Error al crear la cuenta";
            if (error.code === 'auth/email-already-in-use') {
                mensajeError = "Este correo electrónico ya está en uso";
            } else if (error.code === 'auth/invalid-email') {
                mensajeError = "El correo electrónico no es válido";
            } else if (error.code === 'auth/weak-password') {
                mensajeError = "La contraseña es demasiado débil";
            } else if (error.code === 'auth/operation-not-allowed') {
                mensajeError = "La operación no está permitida";
            }
            Alert.alert("Error", mensajeError);
            console.error("Error de Firebase:", error);
        } finally {
            setLoading(false);
        }
    };
    //_______________________________________________________________

    return (
        <View style={styles.container}>
            <AuthLayout>
                <View style={styles.register}>
                    <Text style={styles.titulo}>Crear Cuenta</Text>

                    <FormInput
                        label="Nombre"
                        value={formData.nombre}
                        onChangeText={(text) => handleInputChange('nombre', text)}
                        placeholder="Ingresa tu nombre"
                        required={true}
                    />

                    <FormInput
                        label="Apellido"
                        value={formData.apellido}
                        onChangeText={(value) => handleInputChange('apellido', value)}
                        placeholder="Ingresa tu apellido"
                        
                    />

                    <FormInput
                        label="Correo electrónico"
                        value={formData.email}
                        onChangeText={(value) => handleInputChange('email', value)}
                        placeholder="ejemplo@correo.com"
                        keyboardType="email-address"
                        autoCapitalize="none"
                        required={true}
                    />

                    <FormInput
                        label="Numero De Identidad"
                        value={formData.dni}
                        onChangeText={(value) => handleInputChange('dni', value)}
                        placeholder="Ingrese numero de identidad"
                        keyboardType="numeric"
                        required={true}
                    />

                    <FormInput
                        label="Tipo de Sangre"
                        value={formData.tipo_de_sangre}
                        onChangeText={(value) => handleInputChange('tipo_de_sangre', value)}
                        placeholder="tipo de sanfre : A, B , AB (+ o -)"
                        
                    />

                    <FormInput
                        label="Pasaporte"
                        value={formData.Numero_pasaporte}
                        onChangeText={(value) => handleInputChange('Numero_pasaporte', value)}
                        placeholder="Ingrese numero de Pasaporte"
                        keyboardType="numeric"
                    />

                    <FormInput
                        label="Fecha de Nacimiento"
                        value={formData.fecha_de_nacimiento}
                        onChangeText={(value) => handleInputChange('fecha_de_nacimiento', value)}
                        placeholder="dia / mes / año (01/01/1990)"
                        
                    />

                    <FormInput
                        label="Numero de federado"
                        value={formData.Numero_federado}
                        onChangeText={(value) => handleInputChange('Numero_federado', value)}
                        placeholder="Escriba su numero de federado"

                    />

                    <FormInput
                        label="Numero de Telefono"
                        value={formData.Numero_telefono}
                        onChangeText={(value) => handleInputChange('Numero_telefono', value)}
                        placeholder="Numero de telefono y codigo de area"

                    />


                    <FormInput
                        label="Lugar de residencia"
                        value={formData.lugar_de_residencia}
                        onChangeText={(value) => handleInputChange('lugar_de_residencia', value)}
                        placeholder="Direccion de residencia actual"
                        
                    />


                    <FormInput
                        label="Contraseña"
                        value={formData.contraseña}
                        onChangeText={(value) => handleInputChange('contraseña', value)}
                        placeholder="Escriba su contraseña"
                        secureTextEntry={true}

                    />

                    <FormInput
                        label="Confirmar Contraseña"
                        value={formData.confirmarContraseña}
                        onChangeText={(value) => handleInputChange('confirmarContraseña', value)}
                        placeholder="Repite tu contraseña"
                        secureTextEntry={true}
                    />



                    <FormButton
                        title="Crear Cuenta"
                        onPress={handleCrearUsuario}
                        type="primary"
                        loading={loading}
                    />

                    <FormButton
                        title="Volver al Login"
                        onPress={() => navigation.navigate('Login')}
                        type="secondary"
                    />
                </View>
            </AuthLayout>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    imagen: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    scrollContainer: {
        flexGrow: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 20,
    },
    blurContainer: {
        borderRadius: 10,
        overflow: 'hidden',
    },
    register: {
        width: 350,
        minHeight: 600,
        borderColor: '#fff',
        borderWidth: 2,
        borderRadius: 10,
        padding: 20,
        alignItems: 'center'
    },
    titulo: {
        fontSize: 24,
        fontWeight: 'bold',
        color: 'black',
        marginBottom: 30,
        marginTop: 10,
    },
    inputContainer: {
        width: '100%',
        marginBottom: 15,
    },
    label: {
        fontSize: 16,
        fontWeight: '500',
        color: 'black',
        marginBottom: 5,
    },
    input: {
        width: '100%',
        height: 45,
        borderColor: '#fff',
        borderWidth: 2,
        borderRadius: 10,
        backgroundColor: '#ffffff90',
        paddingHorizontal: 15,
        fontSize: 16,
    },
    button: {
        width: '100%',
        height: 45,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: 8,
        borderWidth: 2,
    },
    buttonPrimary: {
        backgroundColor: '#6792F090',
        borderColor: '#6792F0',
    },
    buttonSecondary: {
        backgroundColor: 'transparent',
        borderColor: '#00CFEB',
    },
    buttonTextPrimary: {
        fontSize: 17,
        fontWeight: '600',
        color: 'white',
    },
    buttonTextSecondary: {
        fontSize: 17,
        fontWeight: '600',
        color: '#00CFEB',
    },
});

/*
        // Validaciones de formato y lógica
        const validacionesFormato = [
            {
                condicion: contraseña !== confirmarContraseña,
                mensaje: "Las contraseñas no coinciden"
            },
            {
                condicion: contraseña.length < 6,
                mensaje: "La contraseña debe tener al menos 6 caracteres"
            },
            {
                condicion: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),
                mensaje: "Por favor ingresa un correo electrónico válido"
            },
            {
                condicion: dni && !/^\d+$/.test(dni),
                mensaje: "El DNI debe contener solo números"
            },
            {
                condicion: Numero_telefono && !/^\d+$/.test(Numero_telefono),
                mensaje: "El número de teléfono debe contener solo números"
            }
        ];

        // Verificar campos obligatorios
        const campoObligatorioFaltante = validacionesObligatorias.find(v =>
            !v.campo || !v.campo.toString().trim()
        );

        if (campoObligatorioFaltante) {
            Alert.alert("Campo requerido", campoObligatorioFaltante.mensaje);
            return;
        }

        // Verificar validaciones de formato
        const errorFormato = validacionesFormato.find(v => v.condicion);
        if (errorFormato) {
            Alert.alert("Error de formato", errorFormato.mensaje);
            return;
        }

*/

/*
  <Image source={require('../../assets/fondo.png')} style={[styles.imagen, StyleSheet.absoluteFill]} />
            <ScrollView contentContainerStyle={styles.scrollContainer}>
                <BlurView intensity={60} style={styles.blurContainer}>
                    <View style={styles.register}>
                        <Text style={styles.titulo}>Crear Cuenta</Text>
                        
                        {/* Nombre }
                        <View style={styles.inputContainer}>
                            <Text style={styles.label}>Nombre</Text>
                            <TextInput 
                                onChangeText={setNombre}
                                style={styles.input} 
                                placeholder="Ingresa tu nombre"
                                value={nombre}
                            />
                        </View>

                        {/* Apellido }
                        <View style={styles.inputContainer}>
                            <Text style={styles.label}>Apellido</Text>
                            <TextInput 
                                onChangeText={setApellido}
                                style={styles.input} 
                                placeholder="Ingresa tu apellido"
                                value={apellido}
                            />
                        </View>

                        {/* Email }
                        <View style={styles.inputContainer}>
                            <Text style={styles.label}>Correo electrónico</Text>
                            <TextInput 
                                onChangeText={setEmail}
                                style={styles.input} 
                                placeholder="ejemplo@correo.com"
                                value={email}
                                autoCapitalize="none"
                                keyboardType="email-address"
                            />
                        </View>

                        {/* Contraseña }
                        <View style={styles.inputContainer}>
                            <Text style={styles.label}>Contraseña</Text>
                            <TextInput 
                                onChangeText={setContraseña}
                                style={styles.input} 
                                placeholder="Mínimo 6 caracteres"
                                secureTextEntry={true}
                                value={contraseña}
                            />
                        </View>

                        {/* Confirmar Contraseña }
                        <View style={styles.inputContainer}>
                            <Text style={styles.label}>Confirmar Contraseña</Text>
                            <TextInput 
                                onChangeText={setConfirmarContraseña}
                                style={styles.input} 
                                placeholder="Repite tu contraseña"
                                secureTextEntry={true}
                                value={confirmarContraseña}
                            />
                        </View>

                        {/* Botón Crear Cuenta }
                        <TouchableOpacity onPress={handleCrearUsuario} style={[styles.button, styles.buttonPrimary]} >
                            <Text style={styles.buttonTextPrimary}>Crear Cuenta</Text>
                        </TouchableOpacity>

                        {/* Botón Volver }
                        <TouchableOpacity onPress={handleVolverLogin} style={[styles.button, styles.buttonSecondary]} >
                            <Text style={styles.buttonTextSecondary}>Volver al Login</Text>
                        </TouchableOpacity>
                    </View>
                </BlurView>
            </ScrollView>
*/