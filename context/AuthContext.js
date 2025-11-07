import React, { createContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // aquí guardaremos los datos del usuario
  const [isLoading, setIsLoading] = useState(true); // para controlar la carga inicial

  // 🔹 Cargar el usuario almacenado (si había sesión previa)
  useEffect(() => {
    const loadUserData = async () => {
      try {
        const storedUser = await AsyncStorage.getItem("user");
        if (storedUser) {
          setUser(JSON.parse(storedUser));
        }
      } catch (error) {
        console.log("Error al cargar usuario almacenado:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadUserData();
  }, []);

  // 🔹 Función para iniciar sesión
  const login = async (userData) => {
    try {
      setUser(userData);
      await AsyncStorage.setItem("user", JSON.stringify(userData));
    } catch (error) {
      console.log("Error al guardar usuario:", error);
    }
  };

  // 🔹 Función para cerrar sesión
  const logout = async () => {
    try {
      setUser(null);
      await AsyncStorage.removeItem("user");
    } catch (error) {
      console.log("Error al cerrar sesión:", error);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn: !!user,
        isLoading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
