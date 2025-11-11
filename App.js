import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import {useAuth, AuthProvider} from './Contexto/AuthContext'
 
// Importar componentes
import Login from "./Components/Login/login";
import Home from "./Components/HomeUser/Home";
import Registro from "./Components/Registro/Registro";
import AdminDashboard from './Admin/AdminDashboard'
import AsistenteDashboard from'./Asistente/AsistenteDashboard'

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen 
          name="Login" 
          component={Login} 
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="HomeUser" 
          component={Home} 
          options={{ title: "Inicio" }}
        />

        <Stack.Screen 
          name="Registro" 
          component={Registro} 
          options={{ title: "Crear usuario" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}