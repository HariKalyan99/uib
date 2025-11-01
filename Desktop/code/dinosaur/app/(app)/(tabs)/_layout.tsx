import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import React, { useEffect } from "react";
import { Platform, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { StatusBarGradient } from "../../../src/components/StatusBarGradient";
import { useTheme } from "../../../src/contexts/ThemeContext";

export default function Layout() {
  const { colors } = useTheme();

  // Tab bar animation values using Reanimated
  const tabBarAnim = useSharedValue(0);

  // Individual tab animations
  const homeAnim = useSharedValue(1);
  const searchAnim = useSharedValue(1);
  const settingsAnim = useSharedValue(1);
  const profileAnim = useSharedValue(1);

  // Entry animation for tab bar using Reanimated
  useEffect(() => {
    tabBarAnim.value = withTiming(1, { duration: 600 });
  }, [tabBarAnim]);

  // Juicy tab selection animation using Reanimated
  const animateTabSelection = (animValue: any) => {
    animValue.value = withSequence(
      withSpring(1.2, { damping: 8, stiffness: 150 }),
      withSpring(1.15, { damping: 10, stiffness: 120 })
    );
  };

  // Reset tab animation using Reanimated
  const resetTabAnimation = (animValue: any) => {
    animValue.value = withSpring(1, { damping: 10, stiffness: 120 });
  };

  // Animated styles for tab bar
  const tabBarAnimatedStyle = useAnimatedStyle(() => {
    return {
      opacity: tabBarAnim.value,
      transform: [{ translateY: (1 - tabBarAnim.value) * 100 }],
    };
  });

  // Animated styles for individual tabs
  const homeAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: homeAnim.value }],
  }));

  const searchAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: searchAnim.value }],
  }));

  const settingsAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: settingsAnim.value }],
  }));

  const profileAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: profileAnim.value }],
  }));

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <StatusBarGradient />
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarShowLabel: false,
          tabBarActiveTintColor: colors.main,
          tabBarInactiveTintColor: colors.textTertiary,
          tabBarStyle: {
            position: "absolute",
            left: 16,
            right: 16,
            bottom: Platform.OS === "ios" ? 0 : 0,
            height: Platform.OS === "ios" ? 65 : 60,
            backgroundColor: colors.background,
            borderTopWidth: 0.25,
            borderTopColor: colors.main,
            elevation: 0,
            shadowColor: "#1565C0",
            shadowOpacity: 0.2,
            shadowOffset: { width: 0, height: 10 },
            shadowRadius: 20,
            borderRadius: 4,
            ...tabBarAnimatedStyle,
          },
          tabBarItemStyle: {
            paddingVertical: Platform.OS === "ios" ? 8 : 6,
            paddingHorizontal: 12,
            paddingBottom: Platform.OS === "ios" ? 8 : 6,
            justifyContent: "center",
            alignItems: "center",
            flex: 1,
          },
          tabBarHideOnKeyboard: true,
          tabBarBackground: () => null,
        }}
      >
        <Tabs.Screen
          name="dyno-shorts"
          options={{
            headerShown: false,
            title: "Home",
            tabBarIcon: ({ color, size, focused }) => {
              if (focused) {
                animateTabSelection(homeAnim);
              } else {
                resetTabAnimation(homeAnim);
              }

              return (
                <Animated.View style={homeAnimatedStyle}>
                  <Ionicons
                    name={focused ? "home" : "home-outline"}
                    color={color}
                    size={size}
                  />
                </Animated.View>
              );
            },
          }}
        />

        <Tabs.Screen
          name="search"
          options={{
            headerShown: false,
            title: "Search",
            tabBarIcon: ({ color, size, focused }) => {
              if (focused) {
                animateTabSelection(searchAnim);
              } else {
                resetTabAnimation(searchAnim);
              }

              return (
                <Animated.View style={searchAnimatedStyle}>
                  <Ionicons
                    name={focused ? "search" : "search-outline"}
                    color={color}
                    size={size}
                  />
                </Animated.View>
              );
            },
          }}
        />

        <Tabs.Screen
          name="index"
          options={{
            headerShown: false,
            title: "Utilities",
            tabBarIcon: ({ color, size, focused }) => {
              if (focused) {
                animateTabSelection(settingsAnim);
              } else {
                resetTabAnimation(settingsAnim);
              }

              return (
                <Animated.View style={settingsAnimatedStyle}>
                  <Ionicons
                    name={focused ? "settings" : "settings-outline"}
                    color={color}
                    size={size}
                  />
                </Animated.View>
              );
            },
          }}
        />

        <Tabs.Screen
          name="dyno-profile"
          options={{
            headerShown: false,
            title: "Profile",
            tabBarIcon: ({ color, size, focused }) => {
              if (focused) {
                animateTabSelection(profileAnim);
              } else {
                resetTabAnimation(profileAnim);
              }

              return (
                <Animated.View style={profileAnimatedStyle}>
                  <Ionicons
                    name={focused ? "person" : "person-outline"}
                    color={color}
                    size={size}
                  />
                </Animated.View>
              );
            },
          }}
        />
      </Tabs>
    </View>
  );
}
