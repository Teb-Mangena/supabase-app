import { Image } from "expo-image";
import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import { Alert, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Onboarding = () => {
  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [imageUrl, setImageUrl] = useState<string | null>(null);

  const takePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();

    if (status !== "granted") {
      Alert.alert("Error", "No permission was granted");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
    });

    if (!result.canceled && result.assets[0]) {
      setImageUrl(result.assets[0].uri);
    }
  };

  const pickImage = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();

    if (status !== "granted") {
      Alert.alert("Error", "No permission was granted");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      setImageUrl(result.assets[0].uri);
    }
  };

  const showImageOptions = () => {
    Alert.alert("Choose", "Choose ways to set your profile", [
      { text: "Camera", onPress: takePhoto },
      { text: "Gallery", onPress: pickImage },
      { text: "Cancel", style: "cancel" },
    ]);
  };

  const handleSubmit = () => {
    if (!name.trim() || !surname.trim()) {
      Alert.alert("Password error", "Password must be at least 8 characters");
      return;
    }
    console.log(name, surname);
  };

  return (
    <SafeAreaView edges={["bottom", "top"]} className="flex-1 bg-white">
      <View className="flex-1 items-center justify-center gap-8 px-6">
        {/* Avatar */}
        <TouchableOpacity onPress={showImageOptions} className="relative">
          {imageUrl ? (
            <Image
              source={{ uri: imageUrl }}
              contentFit="contain"
              style={{
                width: 96, // roughly 6 * 16px
                height: 96,
                borderRadius: 48,
              }}
            />
          ) : (
            <View className="bg-gray-300 border border-gray-400 border-dotted items-center justify-center h-24 w-24 rounded-full">
              <Text className="text-2xl text-gray-700">+</Text>
            </View>
          )}

          <View className="absolute bottom-0 right-0 bg-blue-500 px-3 py-1 rounded-full">
            <Text className="text-white text-xs">Edit</Text>
          </View>
        </TouchableOpacity>

        {/* FORM */}
        <View className="w-full gap-4">
          <Text>Name</Text>
          <TextInput
            placeholder="John"
            autoCapitalize="words"
            className="border border-gray-400 w-full p-3 rounded-xl"
            value={name}
            onChangeText={setName}
          />

          <Text>Surname</Text>
          <TextInput
            placeholder="Doe"
            autoCapitalize="words"
            className="border border-gray-400 w-full p-3 rounded-xl"
            value={surname}
            onChangeText={setSurname}
          />

          <TouchableOpacity
            onPress={handleSubmit}
            className="bg-green-500 mt-6 w-full p-3 rounded-xl"
          >
            <Text className="text-center text-white font-medium">
              Complete Registration
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Onboarding;
