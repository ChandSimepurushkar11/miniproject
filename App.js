import * as React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginScreen from "./screens/LoginScreen";
import RegisterScreen from "./screens/RegisterScreen";
import PhoneLoginScreen from "./screens/PhoneLoginScreen"; 
import MainTabs from "./MainTabs";
import DetailsScreen from "./screens/DetailsScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">

        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="Register"
          component={RegisterScreen}
          options={{ headerShown: false }}
        />

        {/* ⭐ PHONE LOGIN SCREEN */}
        <Stack.Screen
          name="PhoneLogin"
          component={PhoneLoginScreen}
          options={{ title: "Phone Login" }}
        />

        {/* ⭐ MAIN TABS (Home, Search, Favorites, Profile) */}
        <Stack.Screen
          name="MainTabs"
          component={MainTabs}
          options={{ headerShown: false }}
        />

        {/* ⭐ DETAILS SCREEN */}
        <Stack.Screen
          name="Details"
          component={DetailsScreen}
          options={{ title: "Movie Details" }}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}
