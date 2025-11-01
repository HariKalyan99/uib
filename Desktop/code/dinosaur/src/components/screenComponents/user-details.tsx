import { FONTS } from "@/src/constants/Fonts";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useTheme } from "../../contexts/ThemeContext";

interface UserDetailsProps {
    user: any;
}

const UserDetails: React.FC<UserDetailsProps> = React.memo(({ user }) => {
    const navigate = useRouter();
    const { colors } = useTheme();

    const handleFollow = async () => { };

    return (
        <View>
            <TouchableOpacity
                style={styles.flexRow}
                onPress={() => {
                    navigate.push({
                        pathname: "/dyno-profile",
                        params: {
                            username: user?.author.username,
                        },
                    });
                }}
            >
                <Image
                    source={{ uri: user?.thumbnailUrl }}
                    style={styles.img}
                    contentFit="cover"
                />

                <Text style={{ fontFamily: FONTS.Medium, color: colors.text }}>{user?.author.username}</Text>
                {/* {loggedInUser?.id !== user._id && (
          <TouchableOpacity
            style={[
              styles.follow,
              {
                backgroundColor: isFollowing ? 'transparent' : 'white',
                borderWidth: isFollowing ? 1 : 0,
                borderColor: isFollowing ? Colors.disabled : 'white',
              },
            ]}
            onPress={handleFollow}>
            <CustomText
              variant="h9"
              fontFamily={FONTS.Medium}
              style={{color: isFollowing ? 'white' : 'black'}}>
              {isFollowing ? 'Unfollow' : 'Follow'}
            </CustomText>
          </TouchableOpacity>
        )} */}
            </TouchableOpacity>
        </View>
    );
});

const styles = StyleSheet.create({
    img: {
        height: 35,
        width: 35,
        borderRadius: 100,
    },
    follow: {
        borderWidth: 1,
        padding: 5,
        paddingHorizontal: 10,
        borderRadius: 50,
    },
    flexRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        marginBottom: 10,
    },
});

export default UserDetails;
