import { StatusBar } from "expo-status-bar";
import { StyleSheet } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import SplashScreen from "./screens/SplashScreen";
import DashboardActivity from "./screens/DashboardActivity";
import AdminProduct from "./screens/AdminProduct";
import { ThemeProvider } from "./context/ThemeContext";
import NavigationBar from "./components/Footer";
import StatusScreen from "./screens/StatusScreen";
import AdminUsers from "./screens/AdminUsers";

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <ThemeProvider>
      <NavigationContainer>
        <StatusBar style="auto" />
        <Tab.Navigator
          tabBar={(props) => <NavigationBar {...props} />}
          screenOptions={{
            headerShown: false,
          }}
          initialRouteName="Productos"
        >
          <Tab.Screen 
            name="Productos" 
            component={AdminProduct}
          />
          <Tab.Screen 
            name="Estadísticas" 
            component={StatusScreen}
          />
          <Tab.Screen 
            name="Dashboard" 
            component={DashboardActivity}
          />
          <Tab.Screen 
            name="Usuarios" 
            component={AdminUsers}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});