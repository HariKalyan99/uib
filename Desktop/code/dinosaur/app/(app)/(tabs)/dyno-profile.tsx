import { useAuth } from "@clerk/clerk-expo";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from "react-native-reanimated";
import { useTheme } from "../../../src/contexts/ThemeContext";

interface UserProps {
  id: string;
  username: string;
  interests: string[];
  fullName: string;
  avatar: string;
  bio?: string;
  hashtags?: string[];
}

type Author = {
  id: string;
  username: string;
  avatar: string;
};

type VideoPost = {
  id: string;
  type: "video";
  videoUrl: string;
  thumbnailUrl: string;
  title: string;
  author: Author;
  likes: number;
  comments: number;
  shares: number;
};

type ImagePost = {
  id: string;
  type: "image";
  images: string[];
  title: string;
  author: Author;
  likes: number;
  comments: number;
  shares: number;
};

type Post = VideoPost | ImagePost;

export default function Profile() {
  const { colors, isDark, setThemeMode } = useTheme();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"myVideos" | "savedVideos">(
    "myVideos"
  );

  // Animation values using Reanimated
  const fadeAnim = useSharedValue(1);
  const slideAnim = useSharedValue(0);

  // Entry animations
  const headerAnim = useSharedValue(0);
  const profileAnim = useSharedValue(0);
  const bioAnim = useSharedValue(0);
  const activityAnim = useSharedValue(0);
  const contentAnim = useSharedValue(0);
  const [user, setUser] = useState<UserProps | null>({
    id: "u1",
    fullName: "Lakshmi Priya Balaji",
    username: "lakshmi_priya",
    interests: ["Tech", "Movies", "Travel"],
    avatar:
      "https://t4.ftcdn.net/jpg/03/83/25/83/360_F_383258331_D8imaEMl8Q3lf7EKU2Pi78Cn0R7KkW9o.jpg",
    bio: "Passionate about technology, movies, and exploring new places. Love sharing experiences and connecting with like-minded people!",
    hashtags: [
      "#Tech",
      "#Movies",
      "#Travel",
    ],
  });

  // Interest icon mapping
  const interestIcons: {
    [key: string]: { icon: string; description: string };
  } = {
    Tech: { icon: "laptop-outline", description: "Technology & Programming" },
    Movies: { icon: "film-outline", description: "Cinema & Entertainment" },
    Travel: { icon: "airplane-outline", description: "Travel & Adventure" },
    Music: { icon: "musical-notes-outline", description: "Music & Audio" },
    Sports: { icon: "football-outline", description: "Sports & Fitness" },
    Food: { icon: "restaurant-outline", description: "Culinary & Dining" },
    Art: { icon: "color-palette-outline", description: "Art & Design" },
    Gaming: {
      icon: "game-controller-outline",
      description: "Gaming & Entertainment",
    },
  };

  const [myPosts, setMyPosts] = useState<Post[]>([
    {
      id: "p1",
      type: "video",
      videoUrl:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
      thumbnailUrl:
        "https://images.pexels.com/photos/1851164/pexels-photo-1851164.jpeg?auto=compress&cs=tinysrgb&w=400",
      title: "My First Video",
      author: {
        id: "u1",
        username: "john_doe",
        avatar:
          "https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=150",
      },
      likes: 120,
      comments: 15,
      shares: 10,
    },
    {
      id: "p2",
      type: "image",
      images: [
        "https://images.pexels.com/photos/3184183/pexels-photo-3184183.jpeg",
        "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg",
      ],
      title: "Exploring React Native",
      author: {
        id: "u1",
        username: "john_doe",
        avatar:
          "https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=150",
      },
      likes: 85,
      comments: 12,
      shares: 5,
    },
    {
      id: "p3",
      type: "video",
      videoUrl:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
      thumbnailUrl:
        "https://images.pexels.com/photos/2698519/pexels-photo-2698519.jpeg?auto=compress&cs=tinysrgb&w=400",
      title: "Travel Vlog",
      author: {
        id: "u1",
        username: "john_doe",
        avatar:
          "https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=150",
      },
      likes: 300,
      comments: 40,
      shares: 20,
    },
    {
      id: "p4",
      type: "image",
      images: [
        "https://images.pexels.com/photos/414612/pexels-photo-414612.jpeg",
      ],
      title: "Nature Photography",
      author: {
        id: "u1",
        username: "john_doe",
        avatar:
          "https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=150",
      },
      likes: 210,
      comments: 25,
      shares: 12,
    },
  ]);

  const [savedPosts, setSavedPosts] = useState<Post[]>([
    {
      id: "s1",
      type: "video",
      videoUrl:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
      thumbnailUrl:
        "https://images.pexels.com/photos/374710/pexels-photo-374710.jpeg?auto=compress&cs=tinysrgb&w=400",
      title: "Amazing Kdyno Facts",
      author: {
        id: "u2",
        username: "dino_lover",
        avatar:
          "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg",
      },
      likes: 520,
      comments: 65,
      shares: 30,
    },
    {
      id: "s2",
      type: "image",
      images: [
        "https://images.pexels.com/photos/2313686/pexels-photo-2313686.jpeg",
        "https://images.pexels.com/photos/1704120/pexels-photo-1704120.jpeg",
      ],
      title: "Best Travel Destinations 2024",
      author: {
        id: "u3",
        username: "wanderlust",
        avatar:
          "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg",
      },
      likes: 890,
      comments: 120,
      shares: 75,
    },
    {
      id: "s3",
      type: "video",
      videoUrl:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
      thumbnailUrl:
        "https://images.pexels.com/photos/2280549/pexels-photo-2280549.jpeg?auto=compress&cs=tinysrgb&w=400",
      title: "Coding Tips & Tricks",
      author: {
        id: "u4",
        username: "code_master",
        avatar:
          "https://images.pexels.com/photos/1310522/pexels-photo-1310522.jpeg?auto=compress&cs=tinysrgb&w=150",
      },
      likes: 430,
      comments: 52,
      shares: 25,
    },
    {
      id: "s4",
      type: "image",
      images: [
        "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg",
        "https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg",
        "https://images.pexels.com/photos/1438072/pexels-photo-1438072.jpeg",
      ],
      title: "Cooking Tutorial",
      author: {
        id: "u5",
        username: "chef_pro",
        avatar:
          "https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg",
      },
      likes: 290,
      comments: 35,
      shares: 15,
    },
  ]);

  const { signOut } = useAuth();

  // Entry animations on component mount
  useEffect(() => {
    // Staggered entry animations using Reanimated
    headerAnim.value = withTiming(1, { duration: 400 });
    profileAnim.value = withDelay(100, withTiming(1, { duration: 400 }));
    bioAnim.value = withDelay(200, withTiming(1, { duration: 400 }));
    activityAnim.value = withDelay(300, withTiming(1, { duration: 400 }));
    contentAnim.value = withDelay(400, withTiming(1, { duration: 400 }));
  }, [headerAnim, profileAnim, bioAnim, activityAnim, contentAnim]);

  // Animated styles for entry animations
  const headerAnimatedStyle = useAnimatedStyle(() => ({
    opacity: headerAnim.value,
    transform: [{ translateY: (1 - headerAnim.value) * -20 }],
  }));

  const profileAnimatedStyle = useAnimatedStyle(() => ({
    opacity: profileAnim.value,
    transform: [{ translateY: (1 - profileAnim.value) * -20 }],
  }));

  const bioAnimatedStyle = useAnimatedStyle(() => ({
    opacity: bioAnim.value,
    transform: [{ translateY: (1 - bioAnim.value) * -20 }],
  }));

  const activityAnimatedStyle = useAnimatedStyle(() => ({
    opacity: activityAnim.value,
    transform: [{ translateY: (1 - activityAnim.value) * -20 }],
  }));

  const contentAnimatedStyle = useAnimatedStyle(() => ({
    opacity: contentAnim.value,
    transform: [{ translateY: (1 - contentAnim.value) * -20 }],
  }));

  // Animated styles for tab transitions
  const fadeAnimatedStyle = useAnimatedStyle(() => ({
    opacity: fadeAnim.value,
    transform: [{ translateY: slideAnim.value }],
  }));

  const handleLogout = () => {
    Alert.alert("Sign Out", "Are you sure you want to sign out?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Sign Out",
        style: "destructive",
        onPress: () => {
          // setUser(null); will decide later
          signOut();
        },
      },
    ]);
  };

  const handleTabChange = (newTab: "myVideos" | "savedVideos") => {
    if (newTab === activeTab) return;

    // Animate out current content using Reanimated
    fadeAnim.value = withTiming(0, { duration: 150 });
    slideAnim.value = withTiming(
      newTab === "savedVideos" ? -20 : 20,
      { duration: 150 },
      () => {
        // Change tab after animation using runOnJS
        runOnJS(setActiveTab)(newTab);

        // Animate in new content
        fadeAnim.value = withTiming(1, { duration: 200 });
        slideAnim.value = withTiming(0, { duration: 200 });
      }
    );
  };

  const handlePostPress = (post: Post) => {
    // Navigate to dyno-shorts with the selected post
    router.push({
      pathname: "/dyno-shorts",
      params: {
        selectedPost: JSON.stringify(post),
        fromProfile: "true",
      },
    });
  };

  const totalLikes = myPosts.reduce((sum, post) => sum + post.likes, 0);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          {/* Header */}
          <Animated.View style={[styles.header, headerAnimatedStyle]}>
          <Image source={require("../../../assets/main/kdyno.png")} style={styles.logo} />
           

            <View style={styles.headerRightButtons}>
              <TouchableOpacity
                style={[
                  styles.createContentButton,
                  { borderColor: colors.main },
                ]}
                onPress={() => router.push("/upload-dynos")}
              >
                <Ionicons name="add-outline" size={20} color={colors.main} />
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.themeButton]}
                onPress={() => setThemeMode(isDark ? "light" : "dark")}
              >
                <Ionicons
                  name={isDark ? "sunny-outline" : "moon-outline"}
                  size={20}
                  color={isDark ? "white" : colors.main}
                />
              </TouchableOpacity>

              <TouchableOpacity onPress={handleLogout}>
                <Ionicons
                  name="log-out-outline"
                  size={24}
                  color={colors.main}
                />
              </TouchableOpacity>
            </View>
          </Animated.View>

          {/* Profile Info */}
          <Animated.View style={[styles.profileSection, profileAnimatedStyle]}>
            <View style={styles.avatarShadowWrapper}>
              <View style={[styles.avatarContainer]}>
                <Image
                  source={{ uri: user?.avatar }}
                  style={styles.avatarImage}
                />
                <View style={styles.avatarGradient} />
              </View>
            </View>

            <View style={styles.profileInfoContainer}>
              <Text style={[styles.username, { color: colors.text }]}>
                {user?.fullName || "user"}
              </Text>

              {/* Stats */}
              <View style={styles.statsContainer}>
                <View style={styles.statItem}>
                  <Text
                    style={[styles.statLabel, { color: colors.textSecondary }]}
                  >
                    Posts
                  </Text>
                  <Text style={[styles.statNumber, { color: colors.text }]}>
                    {myPosts.length}
                  </Text>
                </View>
                <View style={styles.statItem}>
                  <Text
                    style={[styles.statLabel, { color: colors.textSecondary }]}
                  >
                    Likes
                  </Text>
                  <Text style={[styles.statNumber, { color: colors.text }]}>
                    {totalLikes}
                  </Text>
                </View>
                <View style={styles.statItem}>
                  <Text
                    style={[styles.statLabel, { color: colors.textSecondary }]}
                  >
                    Followers
                  </Text>
                  <Text style={[styles.statNumber, { color: colors.text }]}>
                    1.2K
                  </Text>
                </View>
              </View>
            </View>
          </Animated.View>

          {/* Bio */}
          <Animated.View style={[styles.section, bioAnimatedStyle]}>
            {/* <Text style={[styles.sectionTitle, { color: colors.text }]}>Bio</Text> */}
            <View style={[styles.bioContainer]}>
              <Text
                style={[styles.bioText, { color: colors.text }]}
                numberOfLines={3}
              >
                {user?.bio || "No bio available. Tell us about yourself!"}
              </Text>
            </View>

            {/* Hashtags */}
            {user?.hashtags && user.hashtags.length > 0 && (
              <View style={styles.hashtagsContainer}>
                {user.hashtags.map((hashtag, index) => (
                  <Text
                    key={index}
                    style={[styles.hashtag, { color: colors.textTertiary }]}
                  >
                    {hashtag}
                  </Text>
                ))}
              </View>
            )}
          </Animated.View>

          {/* Interests */}
          {/* <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Interests</Text>
            <View style={styles.interestsContainer}>
              {user?.interests?.map((interest, index) => {
                const interestData = interestIcons[interest];
                return (
                  <View 
                    key={index} 
                    style={[styles.interestItem, { backgroundColor: colors.surfaceSecondary, borderColor: colors.border }]}
                  >
                    <Ionicons 
                      name={interestData?.icon as any || "help-outline"} 
                      size={20} 
                      color={colors.main} 
                    />
                    <Text style={[styles.interestText, { color: colors.text }]}>
                      {interest}
                    </Text>
                  </View>
                );
              })}
            </View>
          </View> */}

          {/* Activity Stats */}
          <Animated.View style={[styles.section, activityAnimatedStyle]}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Activity
            </Text>
            <View
              style={[
                styles.activityContainer,
                { backgroundColor: colors.surface },
              ]}
            >
              <View style={styles.activityItem}>
                <Ionicons name="time-outline" size={24} color={colors.main} />
                <Text style={[styles.activityNumber, { color: colors.text }]}>
                  2.4h
                </Text>
                <Text
                  style={[
                    styles.activityLabel,
                    { color: colors.textSecondary },
                  ]}
                >
                  Time Spent
                </Text>
              </View>
              <View style={styles.activityItem}>
                <Ionicons
                  name="play-circle-outline"
                  size={24}
                  color={colors.main}
                />
                <Text style={[styles.activityNumber, { color: colors.text }]}>
                  47
                </Text>
                <Text
                  style={[
                    styles.activityLabel,
                    { color: colors.textSecondary },
                  ]}
                >
                  Dynos Watched
                </Text>
              </View>
              <View style={styles.activityItem}>
                <Ionicons
                  name="bookmark-outline"
                  size={24}
                  color={colors.main}
                />
                <Text style={[styles.activityNumber, { color: colors.text }]}>
                  {savedPosts.length}
                </Text>
                <Text
                  style={[
                    styles.activityLabel,
                    { color: colors.textSecondary },
                  ]}
                >
                  Saved
                </Text>
              </View>
            </View>
          </Animated.View>

          {/* Content Section with Breadcrumb Navigation */}
          <Animated.View style={[styles.section, contentAnimatedStyle]}>
            {/* Breadcrumb Navigation */}
            <View style={styles.breadcrumbContainer}>
              <TouchableOpacity
                style={[
                  styles.breadcrumbItem,
                  activeTab === "myVideos" && styles.breadcrumbItemActive,
                  {
                    borderBottomColor:
                      activeTab === "myVideos" ? colors.main : "transparent",
                  },
                ]}
                onPress={() => handleTabChange("myVideos")}
              >
                <Ionicons
                  name="grid-outline"
                  size={20}
                  color={
                    activeTab === "myVideos"
                      ? colors.main
                      : colors.textSecondary
                  }
                />
                <Text
                  style={[
                    styles.breadcrumbText,
                    activeTab === "myVideos" && styles.breadcrumbTextActive,
                    {
                      color:
                        activeTab === "myVideos"
                          ? colors.main
                          : colors.textSecondary,
                    },
                  ]}
                >
                  My Posts
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.breadcrumbItem,
                  activeTab === "savedVideos" && styles.breadcrumbItemActive,
                  {
                    borderBottomColor:
                      activeTab === "savedVideos" ? colors.main : "transparent",
                  },
                ]}
                onPress={() => handleTabChange("savedVideos")}
              >
                <Ionicons
                  name="bookmark-outline"
                  size={20}
                  color={
                    activeTab === "savedVideos"
                      ? colors.main
                      : colors.textSecondary
                  }
                />
                <Text
                  style={[
                    styles.breadcrumbText,
                    activeTab === "savedVideos" && styles.breadcrumbTextActive,
                    {
                      color:
                        activeTab === "savedVideos"
                          ? colors.main
                          : colors.textSecondary,
                    },
                  ]}
                >
                  Saved
                </Text>
              </TouchableOpacity>
            </View>

            {/* Content Grid - 3 Column Layout */}
            <Animated.View style={[styles.videosGrid, fadeAnimatedStyle]}>
              {activeTab === "myVideos" ? (
                myPosts.length > 0 ? (
                  <View style={styles.threeColumnGrid}>
                    {myPosts.map((post) => {
                      const thumbnailSource =
                        post.type === "video"
                          ? { uri: post.thumbnailUrl }
                          : { uri: post.images[0] };

                      return (
                        <TouchableOpacity
                          key={post.id}
                          style={[
                            styles.contentCard,
                            {
                              backgroundColor: colors.surfaceSecondary,
                              borderColor: colors.border,
                            },
                          ]}
                          onPress={() => handlePostPress(post)}
                        >
                          <Image
                            source={thumbnailSource}
                            style={styles.contentThumbnail}
                            resizeMode="cover"
                          />
                          <View style={styles.contentOverlay}>
                            <View style={styles.contentGradient} />
                            <View style={styles.contentInfo}>
                              <View style={styles.contentTypeIcon}>
                                <Ionicons
                                  name={
                                    post.type === "video"
                                      ? "play-circle"
                                      : "images"
                                  }
                                  size={12}
                                  color="white"
                                />
                              </View>
                              {post.type === "image" &&
                                post.images.length > 1 && (
                                  <View style={styles.contentImageCount}>
                                    <Text style={styles.contentImageCountText}>
                                      {post.images.length}
                                    </Text>
                                  </View>
                                )}
                            </View>
                          </View>
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                ) : (
                  <View style={styles.emptyState}>
                  <Ionicons
                    name="grid-outline"
                    size={24}
                      color={colors.textSecondary}
                    />
                    <Text
                      style={[
                        styles.emptyStateText,
                        { color: colors.textSecondary },
                      ]}
                    >
                      No posts yet
                    </Text>
                    <Text
                      style={[
                        styles.emptyStateSubtext,
                        { color: colors.textSecondary },
                      ]}
                    >
                      Upload your first content to get started!
                    </Text>
                  </View>
                )
              ) : savedPosts.length > 0 ? (
                <View style={styles.threeColumnGrid}>
                  {savedPosts.map((post) => {
                    const thumbnailSource =
                      post.type === "video"
                        ? { uri: post.thumbnailUrl }
                        : { uri: post.images[0] };

                    return (
                      <TouchableOpacity
                        key={post.id}
                        style={[
                          styles.contentCard,
                          {
                            backgroundColor: colors.surfaceSecondary,
                            borderColor: colors.border,
                          },
                        ]}
                        onPress={() => handlePostPress(post)}
                      >
                        <Image
                          source={thumbnailSource}
                          style={styles.contentThumbnail}
                          resizeMode="cover"
                        />
                        <View style={styles.contentOverlay}>
                          <View style={styles.contentGradient} />
                          <View style={styles.contentInfo}>
                            <View style={styles.contentTypeIcon}>
                              <Ionicons
                                name={
                                  post.type === "video"
                                    ? "play-circle"
                                    : "images"
                                }
                                size={12}
                                color="white"
                              />
                            </View>
                            {post.type === "image" &&
                              post.images.length > 1 && (
                                <View style={styles.contentImageCount}>
                                  <Text style={styles.contentImageCountText}>
                                    {post.images.length}
                                  </Text>
                                </View>
                              )}
                          </View>
                        </View>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              ) : (
                <View style={styles.emptyState}>
                  <Ionicons
                    name="bookmark-outline"
                    size={24}
                    color={colors.textSecondary}
                  />
                  <Text
                    style={[
                      styles.emptyStateText,
                      { color: colors.textSecondary },
                    ]}
                  >
                    No saved content
                  </Text>
                  <Text
                    style={[
                      styles.emptyStateSubtext,
                      { color: colors.textSecondary },
                    ]}
                  >
                    Save posts you like to view them later!
                  </Text>
                </View>
              )}
            </Animated.View>
          </Animated.View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 24,
    paddingTop: 60,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 24,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: "600",
  },
  headerRightButtons: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  createContentButton: {
    padding: 2,
    borderWidth: 1,
    borderRadius: 8,
  },
  themeButton: {
    padding: 8,
    borderRadius: 8,
  },
  profileSection: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 32,
  },
  profileInfoContainer: {
    flex: 1,
    marginLeft: 16,
  },
  logo: {
    width: 32,
    height: 32,
  },
  avatarShadowWrapper: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "rgba(0, 0, 0, 0.2)",
    shadowColor: "#1565C0",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 10,
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    overflow: "hidden",
    position: "relative",
  },
  avatarImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  avatarGradient: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 40,
    backgroundColor: "rgba(0, 0, 0, 0.1)",
  },
  username: {
    fontSize: 16,
    fontFamily: "Poppins-SemiBold",
    marginBottom: 8,
  },
  statsContainer: {
    flexDirection: "row",
    gap: 32,
  },
  statItem: {
    alignItems: "flex-start",
  },
  statLabel: {
    fontSize: 11,
    fontFamily: "Poppins-Regular",
    marginBottom: 2,
  },
  statNumber: {
    fontSize: 13,
    fontFamily: "Poppins-SemiBold",
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: "Poppins-SemiBold",
    marginBottom: 12,
  },
  interestsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  interestItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    gap: 8,
  },
  interestText: {
    fontSize: 12,
    fontFamily: "Poppins-Medium",
  },
  bioContainer: {
    paddingHorizontal: 8,
  },
  bioText: {
    fontSize: 12,
    lineHeight: 18,
    fontFamily: "Poppins-Regular",
  },
  hashtagsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 8,
    paddingHorizontal: 8,
  },
  hashtag: {
    fontSize: 10,
    fontFamily: "Poppins-Regular",
  },
  activityContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    borderRadius: 16,
    padding: 20,
  },
  activityItem: {
    alignItems: "center",
    gap: 8,
  },
  activityNumber: {
    fontSize: 13,
    fontFamily: "Poppins-SemiBold",
    color: "white",
  },
  activityLabel: {
    fontSize: 11,
    fontFamily: "Poppins-Regular",
    color: "#9CA3AF",
  },
  breadcrumbContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    paddingHorizontal: 4,
    gap: 24,
  },
  breadcrumbItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 8,
    gap: 8,
    borderBottomWidth: 2,
    borderBottomColor: "transparent",
  },
  breadcrumbItemActive: {
    borderBottomColor: "transparent", // Will be overridden by inline style
  },
  breadcrumbText: {
    fontSize: 12,
    fontFamily: "Poppins-Medium",
  },
  breadcrumbTextActive: {
    fontFamily: "Poppins-SemiBold",
  },
  videosGrid: {
    marginBottom: 20,
  },
  threeColumnGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 4,
  },
  contentCard: {
    width: "31.5%",
    borderRadius: 4,
    overflow: "hidden",
    borderWidth: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  contentThumbnail: {
    width: "100%",
    height: 160,
    backgroundColor: "rgba(55,65,81,0.4)",
  },
  contentOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  contentGradient: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.2)",
  },
  contentInfo: {
    position: "absolute",
    top: 8,
    right: 8,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  contentTypeIcon: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    alignItems: "center",
  },
  contentImageCount: {
    backgroundColor: "rgba(0,0,0,0.6)",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  contentImageCountText: {
    color: "white",
    fontSize: 9,
    fontWeight: "600",
  },
  contentDetails: {
    padding: 12,
  },
  contentTitle: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 2,
    lineHeight: 16,
  },
  contentAuthor: {
    fontSize: 12,
    marginBottom: 6,
  },
  contentActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  actionText: {
    fontSize: 10,
    fontWeight: "400",
  },
  watchButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    gap: 6,
  },
  watchButtonText: {
    color: "white",
    fontSize: 10,
    fontWeight: "500",
  },
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 48,
    gap: 12,
  },
  emptyStateText: {
    fontSize: 14,
    fontFamily: "Poppins-SemiBold",
    textAlign: "center",
  },
  emptyStateSubtext: {
    fontSize: 12,
    fontFamily: "Poppins-Regular",
    textAlign: "center",
    opacity: 0.7,
  },
});
