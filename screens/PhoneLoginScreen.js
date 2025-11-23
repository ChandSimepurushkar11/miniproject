import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";

export default function PhoneLoginScreen({ navigation }) {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");

  // TEST NUMBER + TEST OTP
  const TEST_PHONE = "+919359072227";
  const TEST_OTP = "123456";

  const handleSendOTP = () => {
    if (phone === TEST_PHONE) {
      alert(`Test OTP sent: ${TEST_OTP}`);
    } else {
      alert("Phone number not registered in test list");
    }
  };

  const handleVerify = () => {
    if (otp === TEST_OTP) {
      alert("Phone Login Successful!");
      navigation.replace("MainTabs");
    } else {
      alert("Incorrect OTP");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Phone Login</Text>

      <TextInput
        placeholder="Enter phone number"
        value={phone}
        onChangeText={setPhone}
        style={styles.input}
      />

      <Button title="Send OTP" onPress={handleSendOTP} />

      <TextInput
        placeholder="Enter OTP"
        value={otp}
        onChangeText={setOtp}
        style={styles.input}
      />

      <Button title="Verify OTP" onPress={handleVerify} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },
  input: {
    borderWidth: 1,
    padding: 12,
    marginVertical: 10,
    borderRadius: 8,
  },
  title: { fontSize: 28, textAlign: "center", marginBottom: 20 },
});
