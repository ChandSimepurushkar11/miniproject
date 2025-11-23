import React from "react";
import { View, Text, Button } from "react-native";
import { auth } from "../firebaseConfig";
import { signOut } from "firebase/auth";

export default function ProfileScreen({ navigation }) {
  const user = auth.currentUser;

  const logout = async () => {
    await signOut(auth);
    navigation.replace("Login");
  };

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 22, marginBottom: 20 }}>Profile</Text>

      <Text style={{ fontSize: 16, marginBottom: 10 }}>
        Email: {user?.email}
      </Text>

      <Button title="Logout" onPress={logout} />
    </View>
  );
}
