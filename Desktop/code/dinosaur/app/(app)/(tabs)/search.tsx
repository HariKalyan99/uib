import CustomView from "@/src/common/custom-view";
import { useTheme } from "@/src/contexts/ThemeContext";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

// Mock data for updated today content
const updatedTodayData = [
  {
    id: "updated_1",
    type: "video",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    thumbnailUrl: "https://images.pexels.com/photos/1851164/pexels-photo-1851164.jpeg?auto=compress&cs=tinysrgb&w=400",
    title: "Latest Tech Trends",
    author: { id: "author_1", username: "TechGuru", avatar: "https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=150" },
    likes: 1240,
    duration: 332,
  },
  {
    id: "updated_2",
    type: "image",
    images: ["https://images.pexels.com/photos/414612/pexels-photo-414612.jpeg"],
    title: "Morning Coffee Art",
    author: { id: "author_2", username: "CoffeeArtist", avatar: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg" },
    likes: 890,
  },
  {
    id: "updated_3",
    type: "video",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    thumbnailUrl: "https://images.pexels.com/photos/2280549/pexels-photo-2280549.jpeg?auto=compress&cs=tinysrgb&w=400",
    title: "Quick Workout",
    author: { id: "author_3", username: "FitnessPro", avatar: "https://images.pexels.com/photos/1310522/pexels-photo-1310522.jpeg?auto=compress&cs=tinysrgb&w=150" },
    likes: 2100,
    duration: 195,
  },
  {
    id: "updated_4",
    type: "image",
    images: ["https://images.pexels.com/photos/3184183/pexels-photo-3184183.jpeg"],
    title: "Sunset Photography",
    author: { id: "author_4", username: "PhotoMaster", avatar: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg" },
    likes: 1560,
  },
];

// Mock data for suggested content
const suggestedData = [
  {
    id: "suggested_1",
    type: "video",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
    thumbnailUrl: "https://images.pexels.com/photos/2698519/pexels-photo-2698519.jpeg?auto=compress&cs=tinysrgb&w=400",
    title: "Cooking Masterclass",
    author: { id: "author_5", username: "ChefMaster", avatar: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150" },
    likes: 3200,
    duration: 500,
  },
  {
    id: "suggested_2",
    type: "image",
    images: ["https://images.pexels.com/photos/2313686/pexels-photo-2313686.jpeg"],
    title: "Urban Art Gallery",
    author: { id: "author_6", username: "UrbanArtist", avatar: "https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg" },
    likes: 980,
  },
  {
    id: "suggested_3",
    type: "video",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
    thumbnailUrl: "https://images.pexels.com/photos/374710/pexels-photo-374710.jpeg?auto=compress&cs=tinysrgb&w=400",
    title: "Drone Adventures",
    author: { id: "author_7", username: "SkyHighDrones", avatar: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150" },
    likes: 4500,
    duration: 285,
  },
  {
    id: "suggested_4",
    type: "image",
    images: ["https://images.pexels.com/photos/1704120/pexels-photo-1704120.jpeg"],
    title: "Beach Vibes",
    author: { id: "author_8", username: "TravelPhotog", avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg" },
    likes: 2100,
  },
];

// Mock data for bento grid (mix of videos and images)
const bentoGridData = [
  {
    id: "search_1",
    type: "video",
    videoUrl:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    thumbnailUrl:
      "https://images.pexels.com/photos/1851164/pexels-photo-1851164.jpeg?auto=compress&cs=tinysrgb&w=400",
    title: "Amazing Tech Review",
    description: "Check out this incredible new gadget! #tech #review",
    author: {
      id: "author_1",
      username: "TechGuru",
      avatar:
        "https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=150",
      interests: ["Technology", "Gaming"],
    },
    likes: 1240,
    comments: 89,
    shares: 45,
    duration: 332,
    createdAt: "2024-01-15T10:30:00Z",
  },
  {
    id: "search_2",
    type: "image",
    images: [
      "https://images.pexels.com/photos/414612/pexels-photo-414612.jpeg",
      "https://images.pexels.com/photos/1704120/pexels-photo-1704120.jpeg",
    ],
    title: "Mountain View",
    description: "Beautiful mountain landscapes #nature #mountains",
    author: {
      id: "author_2",
      username: "NatureLover",
      avatar:
        "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg",
      interests: ["Travel", "Nature"],
    },
    likes: 45000,
    comments: 234,
    shares: 67,
    createdAt: "2024-01-14T18:00:00Z",
  },
  {
    id: "search_3",
    type: "video",
    videoUrl:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    thumbnailUrl:
      "https://images.pexels.com/photos/2280549/pexels-photo-2280549.jpeg?auto=compress&cs=tinysrgb&w=400",
    title: "Basketball Tricks",
    description: "You won't believe this incredible shot! 🏀 #basketball #amazing",
    author: {
      id: "author_3",
      username: "SportsFan",
      avatar:
        "https://images.pexels.com/photos/1310522/pexels-photo-1310522.jpeg?auto=compress&cs=tinysrgb&w=150",
      interests: ["Sports", "Fitness"],
    },
    likes: 2890,
    comments: 156,
    shares: 78,
    duration: 195,
    createdAt: "2024-01-15T09:15:00Z",
  },
  {
    id: "search_4",
    type: "image",
    images: [
      "https://images.pexels.com/photos/3184183/pexels-photo-3184183.jpeg",
      "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg",
    ],
    title: "Startup Life",
    description: "Pitch day 🚀 Which idea would you invest in? #startuplife #hustle",
    author: {
      id: "author_4",
      username: "Entrepreneur",
      avatar:
        "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg",
      interests: ["Business", "Technology"],
    },
    likes: 67000,
    comments: 276,
    shares: 121,
    createdAt: "2024-01-13T16:30:00Z",
  },
  {
    id: "search_5",
    type: "video",
    videoUrl:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
    thumbnailUrl:
      "https://images.pexels.com/photos/2698519/pexels-photo-2698519.jpeg?auto=compress&cs=tinysrgb&w=400",
    title: "Street Food Tour",
    description: "Exploring the most delicious street food in the city 🌮🍜 #foodie #travel",
    author: {
      id: "author_5",
      username: "FoodieVlogs",
      avatar:
        "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150",
      interests: ["Food", "Travel"],
    },
    likes: 1765,
    comments: 234,
    shares: 89,
    duration: 500,
    createdAt: "2024-01-14T20:45:00Z",
  },
  {
    id: "search_6",
    type: "image",
    images: [
      "https://images.pexels.com/photos/2313686/pexels-photo-2313686.jpeg",
    ],
    title: "Street Art",
    description: "Spotted this mural downtown 🎨 #art #streetvibes",
    author: {
      id: "author_6",
      username: "UrbanArtist",
      avatar:
        "https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg",
      interests: ["Art", "Photography"],
    },
    likes: 32000,
    comments: 245,
    shares: 67,
    createdAt: "2024-01-12T14:45:00Z",
  },
  {
    id: "search_7",
    type: "video",
    videoUrl:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
    thumbnailUrl:
      "https://images.pexels.com/photos/374710/pexels-photo-374710.jpeg?auto=compress&cs=tinysrgb&w=400",
    title: "Drone Views",
    description: "Breathtaking drone shots of the mountains 🏔️ #travel #drone",
    author: {
      id: "author_7",
      username: "SkyHighDrones",
      avatar:
        "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150",
      interests: ["Travel", "Photography"],
    },
    likes: 3120,
    comments: 401,
    shares: 189,
    duration: 285,
    createdAt: "2024-01-14T15:20:00Z",
  },
  {
    id: "search_8",
    type: "image",
    images: [
      "https://images.pexels.com/photos/1704120/pexels-photo-1704120.jpeg",
    ],
    title: "Sunset Beach",
    description: "Golden hour at the beach 🌅 #sunset #beach",
    author: {
      id: "author_8",
      username: "TravelPhotog",
      avatar:
        "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg",
      interests: ["Travel", "Photography"],
    },
    likes: 89000,
    comments: 221,
    shares: 98,
    createdAt: "2024-01-12T17:10:00Z",
  },
  {
    id: "search_9",
    type: "video",
    videoUrl:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/VolkswagenGTIReview.mp4",
    thumbnailUrl:
      "https://images.pexels.com/photos/305070/pexels-photo-305070.jpeg?auto=compress&cs=tinysrgb&w=400",
    title: "Car Review",
    description: "Testing the new Volkswagen GTI 🚗💨 #cars #review",
    author: {
      id: "author_9",
      username: "CarEnthusiast",
      avatar:
        "https://images.pexels.com/photos/1704120/pexels-photo-1704120.jpeg?auto=compress&cs=tinysrgb&w=150",
      interests: ["Cars", "Technology"],
    },
    likes: 950,
    comments: 112,
    shares: 54,
    duration: 370,
    createdAt: "2024-01-14T12:00:00Z",
  },
  {
    id: "search_10",
    type: "image",
    images: [
      "https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg",
    ],
    title: "Urban Life",
    description: "City streets at night 🌃 #urban #photography",
    author: {
      id: "author_10",
      username: "CityPhotos",
      avatar:
        "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg",
      interests: ["Photography", "Urban"],
    },
    likes: 54000,
    comments: 132,
    shares: 56,
    createdAt: "2024-01-12T23:20:00Z",
  },
  {
    id: "search_11",
    type: "video",
    videoUrl:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    thumbnailUrl:
      "https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg?auto=compress&cs=tinysrgb&w=400",
    title: "Cooking Show",
    description: "Trying out some campfire recipes 🔥🍲 #cooking #outdoors",
    author: {
      id: "author_11",
      username: "ChefMaster",
      avatar:
        "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg",
      interests: ["Food", "Outdoors"],
    },
    likes: 982,
    comments: 121,
    shares: 43,
    duration: 750,
    createdAt: "2024-01-13T15:10:00Z",
  },
  {
    id: "search_12",
    type: "image",
    images: [
      "https://images.pexels.com/photos/338515/pexels-photo-338515.jpeg",
    ],
    title: "Ocean Waves",
    description: "Relaxing by the sea 🌊 #ocean #beach",
    author: {
      id: "author_12",
      username: "SeaLover",
      avatar:
        "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg",
      interests: ["Travel", "Relaxation"],
    },
    likes: 76000,
    comments: 221,
    shares: 98,
    createdAt: "2024-01-12T17:10:00Z",
  },
];

const SearchScreen = () => {
  const { colors, isDark } = useTheme();
  const { top } = useSafeAreaInsets();
  const [searchText, setSearchText] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("All");

  // Animation values using Reanimated
  const headerAnim = useSharedValue(0);
  const searchAnim = useSharedValue(0);
  const filtersAnim = useSharedValue(0);
  const updatedTodayAnim = useSharedValue(0);
  const suggestedAnim = useSharedValue(0);

  // Entry animations on component mount
  useEffect(() => {
    headerAnim.value = withTiming(1, { duration: 400 });
    searchAnim.value = withDelay(100, withTiming(1, { duration: 400 }));
    filtersAnim.value = withDelay(200, withTiming(1, { duration: 400 }));
    updatedTodayAnim.value = withDelay(300, withTiming(1, { duration: 400 }));
    suggestedAnim.value = withDelay(400, withTiming(1, { duration: 400 }));
  }, [headerAnim, searchAnim, filtersAnim, updatedTodayAnim, suggestedAnim]);

  // Animated styles for entry animations
  const headerAnimatedStyle = useAnimatedStyle(() => ({
    opacity: headerAnim.value,
    transform: [{ translateY: (1 - headerAnim.value) * -20 }],
  }));

  const searchAnimatedStyle = useAnimatedStyle(() => ({
    opacity: searchAnim.value,
    transform: [{ translateY: (1 - searchAnim.value) * -20 }],
  }));

  const filtersAnimatedStyle = useAnimatedStyle(() => ({
    opacity: filtersAnim.value,
    transform: [{ translateY: (1 - filtersAnim.value) * -20 }],
  }));

  const updatedTodayAnimatedStyle = useAnimatedStyle(() => ({
    opacity: updatedTodayAnim.value,
    transform: [{ translateY: (1 - updatedTodayAnim.value) * -20 }],
  }));

  const suggestedAnimatedStyle = useAnimatedStyle(() => ({
    opacity: suggestedAnim.value,
    transform: [{ translateY: (1 - suggestedAnim.value) * -20 }],
  }));

  const filters = [
    { name: "All", icon: "grid-outline" },
    { name: "Videos", icon: "play-outline" },
    { name: "Images", icon: "images-outline" },
    { name: "Accounts", icon: "people-outline" },
    { name: "Hashtags", icon: "pricetag-outline" }
  ];


  const handleItemPress = (item: any, index: number) => {
    // Reorder array to start from the clicked item
    const reorderedData = [
      ...bentoGridData.slice(index),
      ...bentoGridData.slice(0, index),
    ];
    
    // Navigate to dyno-shorts screen with the data
    router.push({
      pathname: "/(app)/(tabs)/dyno-shorts",
      params: {
        data: JSON.stringify(reorderedData),
      },
    });
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + "M";
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + "K";
    }
    return num.toString();
  };

  // Bento grid layout logic
  const getBentoItemStyle = (index: number) => {
    const patterns = [
      { span: 2, height: 250 }, // Large
      { span: 1, height: 180 }, // Medium
      { span: 1, height: 180 }, // Medium
      { span: 1, height: 200 }, // Medium
      { span: 1, height: 220 }, // Medium tall
      { span: 2, height: 200 }, // Wide
    ];

    const patternIndex = index % patterns.length;
    return patterns[patternIndex];
  };

  const renderBentoItem = (item: any, index: number) => {
    const itemStyle = getBentoItemStyle(index);
    const isLarge = itemStyle.span === 2;
    const itemWidth = isLarge ? "100%" : "48%";
    
    // Get thumbnail based on type
    const thumbnail = item.type === "video" 
      ? item.thumbnailUrl 
      : item.images[0];

    return (
      <TouchableOpacity
        key={item.id}
        style={[
          styles.bentoItem,
          {
            width: itemWidth,
            height: itemStyle.height,
            backgroundColor: colors.surface,
            borderColor: colors.border,
            marginBottom: 4,
          },
        ]}
        activeOpacity={0.8}
        onPress={() => handleItemPress(item, index)}
      >
        <Image source={{ uri: thumbnail }} style={styles.bentoImage} />
        
        {/* Gradient Overlay */}
        <View style={styles.gradientOverlay} />

        {/* Content Overlay */}
        <View style={styles.bentoContent}>
          {item.type === "video" && (
            <View style={styles.durationBadge}>
              <Ionicons name="play" size={10} color="#fff" />
              <Text style={styles.durationText}>
                {formatDuration(item.duration)}
              </Text>
            </View>
          )}

          {item.type === "image" && (
            <View style={styles.imageBadge}>
              <Ionicons name="images" size={12} color="#fff" />
            </View>
          )}

          <View style={styles.bentoInfo}>
            <Text style={styles.bentoTitle} numberOfLines={2}>
              {item.title}
            </Text>
            <Text style={styles.bentoAuthor} numberOfLines={1}>
              {item.author.username}
            </Text>
            <View style={styles.bentoStats}>
              {item.type === "video" ? (
                <>
                  <Ionicons name="eye-outline" size={12} color={colors.main} />
                  <Text style={styles.bentoStatsText}>
                    {formatNumber(item.likes)}
                  </Text>
                </>
              ) : (
                <>
                  <Ionicons name="heart-outline" size={12} color={colors.main} />
                  <Text style={styles.bentoStatsText}>
                    {formatNumber(item.likes)}
                  </Text>
                </>
              )}
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <CustomView>
      <ScrollView
        style={[styles.container, { backgroundColor: colors.background }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Header, Search Bar, and Filter Pills Container */}
        <LinearGradient
          colors={[colors.main, colors.background]}
          style={[styles.headerGradient, { paddingTop: top }]}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
        >
          {/* Header Section */}
          <Animated.View style={[styles.header, headerAnimatedStyle]}>
            <View style={styles.headerContent}>
              <View style={styles.taglineContainer}>
                <View style={styles.taglineRow}>
                  <Image source={require("../../../assets/main/kdyno.png")} style={{ width: 20, height: 20, resizeMode: "contain", marginRight: 8 }} />
                  <Text style={[styles.taglineText, { color: '#000000' }]}>
                    Discover Amazing Content
                  </Text>
                </View>
                <View style={styles.taglineRow}>
                  <Ionicons name="trending-up" size={16} color="#000000" style={styles.taglineIcon} />
                  <Text style={[styles.taglineSubtext, { color: '#333333' }]}>
                    Find trending videos & stories that inspire you
                  </Text>
                </View>
              </View>
              <TouchableOpacity
                style={[styles.savedButton, { backgroundColor: colors.surface }]}
                onPress={() => router.push("/(app)/(tabs)/dyno-profile")}
                activeOpacity={0.7}
              >
                <Ionicons name="bookmark-outline" size={20} color="#000000" />
              </TouchableOpacity>
            </View>
          </Animated.View>

          {/* Search Bar */}
          <Animated.View style={[styles.searchContainer, searchAnimatedStyle]}>
            <View
            style={[
              styles.searchBar,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
              },
            ]}
            >
              <Ionicons
                name="search"
                size={20}
                color="#666666"
                style={styles.searchIcon}
              />
              <TextInput
                style={[styles.searchInput, { color: '#000000' }]}
                placeholder="Search for videos, images, users..."
                placeholderTextColor="#999999"
                value={searchText}
                onChangeText={setSearchText}
              />
              {searchText.length > 0 && (
                <TouchableOpacity onPress={() => setSearchText("")}>
                  <Ionicons name="close-circle" size={20} color="#666666" />
                </TouchableOpacity>
              )}
            </View>
          </Animated.View>

          {/* Filter Pills */}
          <Animated.View style={filtersAnimatedStyle}>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.filtersContainer}
              contentContainerStyle={styles.filtersContent}
            >
              {filters.map((filter) => (
                <TouchableOpacity
                  key={filter.name}
                  style={[
                    styles.filterPill,
                    {
                      backgroundColor:
                        selectedFilter === filter.name
                          ? '#000000'
                          : colors.surface,
                      borderColor: selectedFilter === filter.name ? '#000000' : colors.border,
                    },
                  ]}
                onPress={() => setSelectedFilter(filter.name)}
                activeOpacity={0.7}
              >
                <Ionicons 
                  name={filter.icon as any} 
                  size={14} 
                  color={selectedFilter === filter.name ? '#FFFFFF' : '#000000'}
                  style={styles.filterIcon}
                />
                <Text
                  style={[
                    styles.filterText,
                    {
                      color:
                        selectedFilter === filter.name
                          ? '#FFFFFF'
                          : '#000000',
                    },
                  ]}
                  >
                    {filter.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </Animated.View>
        </LinearGradient>

        {/* Updated Today Section */}
        <Animated.View style={[styles.section, updatedTodayAnimatedStyle]}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleContainer}>
              <Ionicons name="time-outline" size={18} color={colors.main} style={styles.sectionIcon} />
              <Text style={[styles.sectionTitle, { color: colors.text }]}>
                Updated Today
              </Text>
            </View>
            <TouchableOpacity style={styles.seeAllButton}>
              <Text style={[styles.seeAllText, { color: colors.borderSecondary }]}>
                See All
              </Text>
              <Ionicons name="chevron-forward" size={14} color={colors.borderSecondary} />
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.horizontalScroll}
          >
            {updatedTodayData.map((item) => {
              const thumbnailSource = item.type === "video" 
                ? { uri: item.thumbnailUrl } 
                : { uri: item.images?.[0] };

              return (
                <TouchableOpacity
                  key={item.id}
                  style={[
                    styles.carouselCard,
                    {
                      backgroundColor: colors.surface,
                      borderColor: colors.border,
                    },
                  ]}
                  onPress={() => handleItemPress(item, 0)}
                >
                  <Image
                    source={thumbnailSource}
                    style={styles.carouselThumbnail}
                    resizeMode="cover"
                  />
                  <View style={styles.carouselOverlay}>
                    <View style={styles.carouselGradient} />
                    <View style={styles.carouselInfo}>
                      <View style={styles.carouselTypeIcon}>
                        <Ionicons
                          name={item.type === "video" ? "play-circle" : "images"}
                          size={12}
                          color="white"
                        />
                      </View>
                    </View>
                  </View>
                  <View style={styles.carouselDetails}>
                    <Text style={[styles.carouselTitle, { color: colors.text }]} numberOfLines={2}>
                      {item.title}
                    </Text>
                    <Text style={[styles.carouselAuthor, { color: colors.textSecondary }]} numberOfLines={1}>
                      @{item.author.username}
                    </Text>
                    <View style={styles.carouselMeta}>
                      <Ionicons name="heart-outline" size={10} color={"#ef4444"} />
                      <Text style={[styles.carouselLikes, { color: colors.textTertiary }]}>
                        {formatNumber(item.likes)}
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </Animated.View>

        {/* Suggested for You Section */}
        <Animated.View style={[styles.section, suggestedAnimatedStyle]}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleContainer}>
              <Ionicons name="bulb-outline" size={18} color={colors.main} style={styles.sectionIcon} />
              <Text style={[styles.sectionTitle, { color: colors.text }]}>
                Suggested for You
              </Text>
            </View>
            <TouchableOpacity style={styles.seeAllButton}>
              <Text style={[styles.seeAllText, { color: colors.borderSecondary }]}>
                See All
              </Text>
              <Ionicons name="chevron-forward" size={14} color={colors.borderSecondary} />
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.horizontalScroll}
          >
            {suggestedData.map((item) => {
              const thumbnailSource = item.type === "video" 
                ? { uri: item.thumbnailUrl } 
                : { uri: item.images?.[0] };

              return (
                <TouchableOpacity
                  key={item.id}
                  style={[
                    styles.carouselCard,
                    {
                      backgroundColor: colors.surface,
                      borderColor: colors.border,
                    },
                  ]}
                  onPress={() => handleItemPress(item, 0)}
                >
                  <Image
                    source={thumbnailSource}
                    style={styles.carouselThumbnail}
                    resizeMode="cover"
                  />
                  <View style={styles.carouselOverlay}>
                    <View style={styles.carouselGradient} />
                    <View style={styles.carouselInfo}>
                      <View style={styles.carouselTypeIcon}>
                        <Ionicons
                          name={item.type === "video" ? "play-circle" : "images"}
                          size={12}
                          color="white"
                        />
                      </View>
                    </View>
                  </View>
                  <View style={styles.carouselDetails}>
                    <Text style={[styles.carouselTitle, { color: colors.text }]} numberOfLines={2}>
                      {item.title}
                    </Text>
                    <Text style={[styles.carouselAuthor, { color: colors.textSecondary }]} numberOfLines={1}>
                      @{item.author.username}
                    </Text>
                    <View style={styles.carouselMeta}>
                      <Ionicons name="heart-outline" size={10} color={"#ef4444"} />
                      <Text style={[styles.carouselLikes, { color: colors.textTertiary }]}>
                        {formatNumber(item.likes)}
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </Animated.View>

        {/* Bento Grid Section */}
        {/* <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Discover
            </Text>
            <TouchableOpacity>
              <Text style={[styles.seeAllText, { color: colors.borderSecondary }]}>
                See All
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.bentoGrid}>
            {bentoGridData.map((item, index) => renderBentoItem(item, index))}
          </View>
        </View> */}

        {/* Bottom Padding for Tab Bar */}
        <View style={{ height: 80 }} />
      </ScrollView>
    </CustomView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerGradient: {
    overflow: 'hidden',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  headerContent: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },
  taglineContainer: {
    flex: 1,
    marginRight: 16,
  },
  taglineRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  taglineIcon: {
    marginRight: 8,
  },
  taglineText: {
    fontSize: 18,
    fontFamily: "Poppins-Bold",
  },
  taglineSubtext: {
    fontSize: 13,
    fontFamily: "Poppins-Medium",
    opacity: 0.9,
  },
  savedButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "transparent",
  },
  searchContainer: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    fontFamily: "Poppins-Medium",
  },
  filtersContainer: {
    marginBottom: 20,
  },
  filtersContent: {
    paddingHorizontal: 20,
    gap: 8,
  },
  filterPill: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    marginRight: 8,
    gap: 6,
  },
  filterIcon: {
    marginRight: 2,
  },
  filterText: {
    fontSize: 12,
    fontFamily: "Poppins-SemiBold",
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionTitleContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  sectionIcon: {
    marginRight: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: "Poppins-SemiBold",
  },
  seeAllButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  seeAllText: {
    fontSize: 12,
    fontFamily: "Poppins-Medium",
  },
  horizontalScroll: {
    marginHorizontal: -20,
    paddingHorizontal: 20,
  },
  carouselCard: {
    width: 150,
    marginRight: 16,
    borderRadius: 12,
    overflow: "hidden",
    borderWidth: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  carouselThumbnail: {
    width: "100%",
    height: 140,
    backgroundColor: "rgba(55,65,81,0.4)",
  },
  carouselOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  carouselGradient: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  carouselInfo: {
    position: "absolute",
    top: 8,
    right: 8,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  carouselTypeIcon: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    alignItems: "center",
  },
  carouselDetails: {
    padding: 12,
  },
  carouselTitle: {
    fontSize: 12,
    fontFamily: "Poppins-SemiBold",
    marginBottom: 4,
  },
  carouselAuthor: {
    fontSize: 10,
    fontFamily: "Poppins-Regular",
    marginBottom: 8,
  },
  carouselMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  carouselLikes: {
    fontSize: 9,
    fontFamily: "Poppins-Regular",
  },
  bentoGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  bentoItem: {
    borderRadius: 16,
    overflow: "hidden",
    position: "relative",
    borderWidth: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  bentoImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  gradientOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: "60%",
    backgroundColor: "rgba(0, 0, 0, 0.6)",
  },
  bentoContent: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    padding: 12,
    justifyContent: "space-between",
  },
  durationBadge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    gap: 4,
  },
  durationText: {
    color: "#fff",
    fontSize: 11,
    fontFamily: "Poppins-SemiBold",
  },
  imageBadge: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    padding: 6,
    borderRadius: 6,
  },
  bentoInfo: {
    gap: 4,
  },
  bentoTitle: {
    color: "#fff",
    fontSize: 13,
    fontFamily: "Poppins-SemiBold",
  },
  bentoAuthor: {
    color: "rgba(255, 255, 255, 0.8)",
    fontSize: 11,
    fontFamily: "Poppins-Regular",
  },
  bentoStats: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 4,
  },
  bentoStatsText: {
    color: "#fff",
    fontSize: 10,
    fontFamily: "Poppins-Medium",
  },
});

export default SearchScreen;


