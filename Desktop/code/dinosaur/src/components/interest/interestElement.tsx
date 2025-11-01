import { FontAwesome5, Ionicons, MaterialIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, ViewStyle } from "react-native";

// Make sure the interface is exported to be used in Interests.tsx
export interface Interest {
  id: string;
  name: string;
  icon: string;
  iconFamily: 'MaterialIcons' | 'FontAwesome5' | 'Ionicons';
  color: string;
}

interface InterestCardProps {
  interest: Interest;
  isSelected: boolean;
  isDisabled?: boolean;
  onPress: () => void;
  colors: {
    main: string;
    primary: string;
    background: string;
    surface: string;
    surfaceSecondary: string;
    text: string;
    textSecondary: string;
    textTertiary: string;
    border: string;
    borderSecondary: string;
    accent: string;
    success: string;
    warning: string;
    error: string;
    info: string;
    gradient: string[];
    cardBackground: string;
    overlay: string;
  };
  containerStyle?: ViewStyle;
}

export function InterestCard({
  interest,
  isSelected,
  isDisabled = false,
  onPress,
  colors,
  containerStyle,
}: InterestCardProps) {
  const hexToRgba = (hex: string, alpha: number) => {
    const sanitized = hex.replace('#', '');
    const bigint = parseInt(sanitized, 16);
    const r = (bigint >> 16) & 255;
    const g = (bigint >> 8) & 255;
    const b = bigint & 255;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  };

  const renderIcon = () => {
    const iconProps = {
      name: interest.icon as any,
      size: 20,
      color: isSelected ? "#FFFFFF" : (isDisabled ? colors.textSecondary : interest.color),
      style: styles.icon
    };

    switch (interest.iconFamily) {
      case 'MaterialIcons':
        return <MaterialIcons {...iconProps} />;
      case 'FontAwesome5':
        return <FontAwesome5 {...iconProps} />;
      case 'Ionicons':
        return <Ionicons {...iconProps} />;
      default:
        return <MaterialIcons {...iconProps} />;
    }
  };
  
  return (
    <TouchableOpacity
      style={[
        styles.container,
        {
          backgroundColor: isSelected ? hexToRgba(interest.color, 0.9) : (isDisabled ? colors.surfaceSecondary : colors.surface),
          borderColor: isSelected ? interest.color : (isDisabled ? colors.borderSecondary : colors.border),
        },
        isSelected && styles.selected,
        isDisabled && styles.disabled,
        containerStyle,
      ]}
      onPress={isDisabled ? undefined : onPress}
      activeOpacity={isDisabled ? 1 : 0.7}
      disabled={isDisabled}
    >
      <LinearGradient
        colors={[
          hexToRgba(colors.main, isSelected ? 0.35 : 0.18),
          hexToRgba(colors.background, isSelected ? 0.12 : 0.06),
        ]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradientBackground}
      />
      {renderIcon()}
      <Text
        style={[
          styles.name,
          { color: isSelected ? "#FFFFFF" : (isDisabled ? colors.textSecondary : colors.text) },
        ]}
      >
        {interest.name}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '48%',
    aspectRatio: 1,
    flexDirection: "column", // Arrange icon and text vertically
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 6,
    paddingHorizontal: 6,
    borderRadius: 16, // Rounded corners for card design
    marginBottom: 12,
    borderWidth: 1.2,
    overflow: 'hidden',
  },
  gradientBackground: {
    ...StyleSheet.absoluteFillObject,
  },
  selected: {
    transform: [{ scale: 1.02 }], // Subtle zoom effect
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 5,
  },
  disabled: {
    opacity: 0.5,
  },
  icon: {
    marginBottom: 8, // Space between icon and text
  },
  name: {
    fontSize: 11,
    fontWeight: "600",
    textAlign: "center",
    lineHeight: 14,
  },
});