import { AntDesign } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { FC } from "react";
import { Text, TouchableOpacity } from "react-native";
import { useTheme } from "../../contexts/ThemeContext";

interface UploadButtonProps {
  onPress?: () => void;
  title?: string;
}

const UploadButton: FC<UploadButtonProps> = ({ onPress, title = "Upload" }) => {
  const router = useRouter();
  const { colors } = useTheme();

  const handlePress = () => {
    if (onPress) {
      onPress();
    } else {
      // default: navigate to upload-dynos screen
      router.push("/(app)/(tabs)/upload-dynos");
    }
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: colors.primary,
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 12,
      }}
    >
      <AntDesign name="upload" size={20} color={colors.text} style={{ marginRight: 8 }} />
      <Text style={{ color: colors.text, fontWeight: "600", fontSize: 16 }}>{title}</Text>
    </TouchableOpacity>
  );
};

export default UploadButton;
