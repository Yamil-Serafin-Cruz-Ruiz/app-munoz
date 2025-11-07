import React, { useState, useContext } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Image,
  ImageBackground,
  ActivityIndicator,
} from "react-native";
import { UserIcon, LockClosedIcon } from "react-native-heroicons/outline";
import { AuthContext } from "../context/AuthContext"; // 👈 Importamos el contexto
import logoImage from "../assets/muñoz_logo.png";
import backgroundImage from "../assets/negocio.png";

const LoginScreen = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useContext(AuthContext); // 👈 Accedemos al método global de login

  const handleLogin = async () => {
    if (email === "" || password === "") {
      Alert.alert("Error", "Por favor completa todos los campos");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("http://10.184.1.80:3000/api//login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        // 🔹 Guardamos los datos del usuario en el contexto
        await login(data.user);

        Alert.alert("Éxito", "Inicio de sesión correcto");
      } else {
        Alert.alert("Error", data.message || "Credenciales incorrectas");
      }
    } catch (error) {
      console.log("Error al iniciar sesión:", error);
      Alert.alert("Error", "No se pudo conectar con el servidor");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ImageBackground
      source={backgroundImage}
      style={styles.backgroundImage}
      resizeMode="cover"
    >
      <View style={styles.overlay} />
      <View style={styles.container}>
        <View style={styles.header}>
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
          <Text style={styles.welcome}>Bienvenido a la App</Text>
          <Text style={styles.appName}>Muñoz AutoPartes</Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>Inicia Sesión</Text>
          <View style={styles.inputBox}>
            <UserIcon size={24} color="#666" />
            <TextInput
              style={styles.input}
              placeholder="Ingresa tu Correo"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <Text style={styles.label}>Contraseña</Text>
          <View style={styles.inputBox}>
            <LockClosedIcon size={24} color="#666" />
            <TextInput
              style={styles.input}
              placeholder="Ingresa tu Contraseña"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
          </View>

          <TouchableOpacity
            style={styles.button}
            onPress={handleLogin}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Iniciar Sesión</Text>
            )}
          </TouchableOpacity>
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
    padding: 30,
  },
  header: {
    alignItems: "center",
    marginBottom: 50,
  },
  logo: {
    paddingBottom: 80,
    marginBottom: 20,
  },
  welcome: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 5,
  },
  appName: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#fff",
  },
  form: {
    width: "100%",
  },
  label: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 10,
  },
  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 25,
    paddingHorizontal: 15,
    height: 55,
    marginBottom: 20,
  },
  input: {
    flex: 1,
    fontSize: 16,
    marginLeft: 10,
  },
  button: {
    backgroundColor: "#f39c12",
    borderRadius: 25,
    height: 55,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
  },
});

export default LoginScreen;
