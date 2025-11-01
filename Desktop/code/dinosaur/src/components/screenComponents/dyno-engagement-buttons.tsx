import { Colors } from "@/src/constants/colors";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { RFValue } from "react-native-responsive-fontsize";
import { FONTS } from "../../constants/Fonts";

interface EngagementButtonProps {
  likes: number;
  comments: number;
  onLike: () => void;
  onComment: () => void;
  onShare: () => void;
  onLongPressLike: () => void;
  isLiked: boolean;
}

const DynoEngagementButtons: React.FC<EngagementButtonProps> = ({
  isLiked,
  onComment,
  onLike,
  onLongPressLike,
  onShare,
  comments,
  likes,
}) => {
  return (
    <View style={styles.engagementButtonsContainer}>
      <TouchableOpacity
        style={styles.button}
        onPress={onLike}
        onLongPress={onLongPressLike}
      >
        <Ionicons
          name={isLiked ? "heart" : "heart-outline"}
          size={RFValue(22)}
          color={isLiked ? Colors.like : Colors.white}
        />
        <Text style={{ fontFamily: FONTS.Medium }} className="text-white">
          {likes}
        </Text>
      </TouchableOpacity>

      {/* <TouchableOpacity style={styles.button} onPress={onComment}>
        <Ionicons name={"chatbubble"} size={RFValue(22)} color={Colors.white} />

        <Text style={{ fontFamily: FONTS.Medium }} className="text-white">
          {comments}
        </Text>
      </TouchableOpacity> */}

      <TouchableOpacity style={styles.button} onPress={onShare}>
        <Ionicons name={"share"} size={RFValue(22)} color={Colors.white} />
        <Text style={{ fontFamily: FONTS.Medium }} className="text-white">
          Share
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  button: {
    marginVertical: 15,
    justifyContent: "center",
    alignItems: "center",
  },
  engagementButtonsContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    gap: 10,
  }
});

export default DynoEngagementButtons;
