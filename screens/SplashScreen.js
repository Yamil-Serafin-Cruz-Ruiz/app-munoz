import React, { useEffect } from "react";
import { View, Text, StyleSheet, ImageBackground, Image } from "react-native";
import logoImage from "../assets/munoz-logo-alt.png"
import backgroundImage from "../assets/carbono-fondo.png" // Cambia esta ruta a tu imagen

const SplashScreen = ({ navigation }) => {
  // Esta función se ejecuta cuando la pantalla carga
  useEffect(() => {
    // Espera 3 segundos y luego navega a la pantalla de Login
    const timer = setTimeout(() => {
      // Descomenta esta línea cuando tengas navegación configurada
      // navigation.navigate('Login');
      console.log("Navegando a Login...");
    }, 3000);

    // Limpia el timer cuando el componente se desmonta
    return () => clearTimeout(timer);
  }, []);

  return (
    <ImageBackground
      source={backgroundImage}
      style={styles.backgroundImage}
      resizeMode="stretch"
    >
      {/* Overlay verde con opacidad */}
      <View style={styles.overlay} />

      {/* Logo centrado */}
      <View style={styles.container}>
        <View style={styles.logo}>
          <Image
            source={logoImage}
            style={{
              width: 250,
              height: 150,
              resizeMode: "contain",
            }}
          />
        </View>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(34, 146, 80, 0.75)",
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    padding: 20,
  },
  logoText: {
    fontSize: 40,
    fontWeight: "bold",
    color: "#fff",
    letterSpacing: 2,
  },
  logoSubtext: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
    letterSpacing: 3,
  },
});

export default SplashScreen;
