import React, { useContext } from "react";
import { NavigationContainer } from "@react-navigation/native";
// import { createStackNavigator } from "@react-navigation/stack";
// import { AuthProvider } from "./mobile-app/Pages/auth";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import {
  UserDataProvider,
  UserDataContext,
} from "./components/UserDataContext"; // your context/provider
import Dashboard from "./app/Screens/Main/Dashboard";
import ThermostatStats from "./app/Screens/Main/Thermostat/ThermostatStats";
import Menu from "./app/Screens/Main/Menu";
import Splash from "./app/Screens/Onboarding/Splash";
import Register from "./app/Screens/Auth/Register";
import Login from "./app/Screens/Auth/Login";
import { Provider } from "react-redux";
import store from "./components/Toolkit/Store";
import HomeScreen from "./app/Screens/Main/HomeScreen";
import ThermostatDashboard from "./app/Screens/Main/Thermostat/Dashboard";
import SmartPantryDashboard from "./app/Screens/Main/SmartPantry/Dashboard";
import AppliancesDashboard from "./app/Screens/Main/Appliances/Dashboard";
// import Login from "./app/Screens/Pages/Login";
// import Login from "./app/Screens/Pages/Login"; // your OAuth login screen

const Stack = createNativeStackNavigator();

function MainNavigator() {
  //   const { userId } = useContext(UserDataContext);

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName={"Splash"}
        // initialRouteName={"HomeScreen"}
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="SmartPantry Dashboard" component={SmartPantryDashboard} />
        <Stack.Screen name="Dashboard" component={Dashboard} />
        <Stack.Screen name="Splash" component={Splash} />
        <Stack.Screen name="Thermostat Dashboard" component={ThermostatDashboard} />
        <Stack.Screen name="Thermostat Statistics" component={ThermostatStats} />
        <Stack.Screen name="Menu" component={Menu} />
        <Stack.Screen name="Register" component={Register} />
        <Stack.Screen name="Appliances Dashboard" component={AppliancesDashboard} />
        <Stack.Screen name="Login" component={Login} />
        {/* <Stack.Screen name="HomeScreen" component={HomeScreen} /> */}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <UserDataProvider>
        <MainNavigator />
      </UserDataProvider>
    </Provider>
  );
}
