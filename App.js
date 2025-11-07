import { StatusBar } from "expo-status-bar";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createStackNavigator } from "@react-navigation/stack";
import { StyleSheet, View, ActivityIndicator } from "react-native";
import { ThemeProvider } from "./context/ThemeContext";
import { AuthProvider, AuthContext } from "./context/AuthContext"; // 👈 Importamos el contexto

// Screens
import SplashScreen from "./screens/SplashScreen";
import DashboardActivity from "./screens/DashboardActivity";
import AdminProduct from "./screens/AdminProduct";
import StatusScreen from "./screens/StatusScreen";
import AdminUsers from "./screens/AdminUsers";
import LoginScreen from "./screens/Login";
import NavigationBar from "./components/Footer";

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

// 👇 TabNavigator: tu estructura con el footer
function MainTabs() {
  return (
    <Tab.Navigator
      tabBar={(props) => <NavigationBar {...props} />}
      screenOptions={{
        headerShown: false,
      }}
      initialRouteName="AdminProduct"
    >
      <Tab.Screen name="Productos" component={AdminProduct} />
      <Tab.Screen name="Estadísticas" component={StatusScreen} />
      <Tab.Screen name="Dashboard" component={DashboardActivity} />
      <Tab.Screen name="Usuarios" component={AdminUsers} />
    </Tab.Navigator>
  );
}

// 👇 Controlador principal de navegación
function RootNavigator() {
  const { isLoggedIn, isLoading } = React.useContext(AuthContext);

  if (isLoading) {
    // Mientras carga el estado (por ejemplo, leyendo AsyncStorage)
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#229250" />
      </View>
    );
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!isLoggedIn ? (
        <Stack.Screen name="Login" component={LoginScreen} />
      ) : (
        <Stack.Screen name="MainTabs" component={MainTabs} />
      )}
    </Stack.Navigator>
  );
}

// 👇 App principal
export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <NavigationContainer>
          <StatusBar style="auto" />
          <RootNavigator />
        </NavigationContainer>
      </AuthProvider>
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  loaderContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
