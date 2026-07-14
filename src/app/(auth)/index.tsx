import { Link } from "expo-router";
import React, { useState } from "react";
import { Alert, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const SignIn = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert("Missing fields", "All fields must be filled");
      return;
    }

    console.log("SignIn:", email, password);
  };

  return (
    <SafeAreaView edges={["top", "bottom"]} className="flex-1 bg-white">
      <View className="flex-1 items-center justify-center gap-6 px-6">
        {/* HEADER */}
        <Text className="text-2xl font-semibold text-blue-500">
          Welcome back
        </Text>

        {/* FORM */}
        <View className="w-full gap-3">
          <Text>Email</Text>
          <TextInput
            placeholder="john@gmail.com"
            autoCapitalize="none"
            keyboardType="email-address"
            className="border border-gray-400 w-full p-3 rounded-xl"
            value={email}
            onChangeText={setEmail}
          />

          <Text>Password</Text>
          <TextInput
            placeholder="Enter password"
            autoCapitalize="none"
            secureTextEntry
            className="border border-gray-400 w-full p-3 rounded-xl"
            value={password}
            onChangeText={setPassword}
          />

          <TouchableOpacity
            onPress={handleSubmit}
            className="bg-green-500 mt-4 w-full p-3 rounded-xl"
          >
            <Text className="text-center text-white font-medium">Login</Text>
          </TouchableOpacity>
        </View>

        {/* FOOTER */}
        <Link href={"/(auth)/sign-up"}>
          <Text className="text-blue-600">Create account</Text>
        </Link>
      </View>
    </SafeAreaView>
  );
};

export default SignIn;
