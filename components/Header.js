import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";
import { Bars3Icon, MoonIcon, SunIcon } from "react-native-heroicons/outline";
import { useTheme } from "../context/ThemeContext";
import logoImage from "../assets/muñoz_logo.png";

const Header = ({ userName = "Jose Batafat" }) => {
  const { theme, isDarkMode, toggleTheme } = useTheme();

  return (
    <View
      style={[styles.container, { backgroundColor: theme.headerBackground }]}
    >
      {/* Fila superior con iconos y logo */}
      <View style={styles.topRow}>
        {/* Botón de menú hamburguesa */}
        <TouchableOpacity style={styles.iconButton}>
          <Bars3Icon size={28} color={theme.text} />
        </TouchableOpacity>

        {/* Logo */}
        <View style={[styles.logo]}>
          <Image
            source={logoImage}
            style={{
              width: 150,
              height: 150,
              resizeMode: "contain",
            }}
          />
        </View>

        {/* Botón de modo oscuro */}
        <TouchableOpacity style={styles.iconButton} onPress={toggleTheme}>
          {isDarkMode ? (
            <SunIcon size={28} color={theme.text} />
          ) : (
            <MoonIcon size={28} color={theme.text} />
          )}
        </TouchableOpacity>
      </View>

      {/* Texto de saludo */}
      <View style={styles.greetingContainer}>
        <Text style={[styles.greetingText, { color: theme.text }]}>
          Hola de Nuevo,
        </Text>
        <Text style={[styles.userName, { color: theme.text }]}>{userName}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderRadius: 25,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  iconButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    paddingTop: 10,
  },
  greetingContainer: {
    marginTop: -25,
  },
  greetingText: {
    fontSize: 16,
    fontWeight: "bold",
  },
  userName: {
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default Header;
