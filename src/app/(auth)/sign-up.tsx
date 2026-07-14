import { useAuthStore } from "@/src/store/useAuthStore";
import { Link, RelativePathString } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const SignUp = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { signUp } = useAuthStore();

  const handleSubmit = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert("Missing fields", "All fields must be filled");
      return;
    }
    if (password.length < 8) {
      Alert.alert("Password error", "Password must be at least 8 characters");
      return;
    }

    setIsLoading(true);

    try {
      await signUp(email, password);
    } catch {
      Alert.alert("Error", "Failed to signup");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView edges={["top", "bottom"]} className="flex-1 bg-white">
      <View className="flex-1 items-center justify-center gap-6 px-6">
        {/* HEADER */}
        <Text className="text-2xl font-semibold text-blue-500">
          Create your account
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
            disabled={isLoading}
            className="bg-green-500 mt-4 w-full p-3 rounded-xl"
          >
            {isLoading ? (
              <ActivityIndicator size={"small"} />
            ) : (
              <Text className="text-center text-white font-medium">
                Sign Up
              </Text>
            )}
          </TouchableOpacity>
        </View>

        {/* FOOTER */}
        <Link href={"/(auth)/" as RelativePathString}>
          <Text className="text-blue-600">Already have an account? Login</Text>
        </Link>
        <Link href={"/(auth)/onboarding"}>
          <Text className="text-blue-600">onboarding</Text>
        </Link>
      </View>
    </SafeAreaView>
  );
};

export default SignUp;
