import { useAuth } from "@clerk/clerk-expo";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useEffect } from "react";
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
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "../../../src/contexts/ThemeContext";

export default function Page() {
  const { colors } = useTheme();
  const { top } = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.background, paddingTop: top },
      ]}
    >
      <Content />
    </View>
  );
}

function Content() {
  const { signOut } = useAuth();
  const { colors } = useTheme();
  const router = useRouter();

  // Animation values using Reanimated
  const trendingAnim = useSharedValue(0);
  const coursesAnim = useSharedValue(0);
  const ebooksAnim = useSharedValue(0);
  const statsAnim = useSharedValue(0);

  // Entry animations on component mount
  useEffect(() => {
    trendingAnim.value = withDelay(100, withTiming(1, { duration: 400 }));
    coursesAnim.value = withDelay(200, withTiming(1, { duration: 400 }));
    ebooksAnim.value = withDelay(300, withTiming(1, { duration: 400 }));
    statsAnim.value = withDelay(400, withTiming(1, { duration: 400 }));
  }, [trendingAnim, coursesAnim, ebooksAnim, statsAnim]);

  // Animated styles for entry animations
  const trendingAnimatedStyle = useAnimatedStyle(() => ({
    opacity: trendingAnim.value,
    transform: [{ translateY: (1 - trendingAnim.value) * -20 }],
  }));

  const coursesAnimatedStyle = useAnimatedStyle(() => ({
    opacity: coursesAnim.value,
    transform: [{ translateY: (1 - coursesAnim.value) * -20 }],
  }));

  const ebooksAnimatedStyle = useAnimatedStyle(() => ({
    opacity: ebooksAnim.value,
    transform: [{ translateY: (1 - ebooksAnim.value) * -20 }],
  }));

  const statsAnimatedStyle = useAnimatedStyle(() => ({
    opacity: statsAnim.value,
    transform: [{ translateY: (1 - statsAnim.value) * -20 }],
  }));

  const handleSignout = () => {
    Alert.alert("Sign Out", "Are you sure you want to sign out", [
      { text: "Cancel", style: "cancel" },
      { text: "Sign Out", style: "destructive", onPress: () => signOut() },
    ]);
  };

  const trendingTopics = [
    { icon: "rocket-outline", title: "Space Exploration", count: "2.3M" },
    { icon: "color-palette-outline", title: "Digital Art", count: "1.8M" },
    { icon: "restaurant-outline", title: "Cooking Hacks", count: "3.1M" },
    { icon: "bulb-outline", title: "Tech Innovation", count: "2.7M" },
    { icon: "globe-outline", title: "Travel", count: "4.2M" },
    { icon: "musical-notes-outline", title: "Music", count: "5.1M" },
  ];

  const courses = [
    {
      id: "c1",
      title: "React Native Masterclass",
      instructor: "Sarah Johnson",
      duration: "12 hours",
      rating: 4.8,
      students: "15.2K",
      price: "$89",
      thumbnail: "https://picsum.photos/400/300?random=1",
      category: "Programming",
    },
    {
      id: "c2",
      title: "Digital Photography",
      instructor: "Mike Chen",
      duration: "8 hours",
      rating: 4.9,
      students: "8.7K",
      price: "$59",
      thumbnail: "https://picsum.photos/400/300?random=2",
      category: "Photography",
    },
    {
      id: "c3",
      title: "UI/UX Design Fundamentals",
      instructor: "Emma Davis",
      duration: "15 hours",
      rating: 4.7,
      students: "22.1K",
      price: "$99",
      thumbnail: "https://picsum.photos/400/300?random=3",
      category: "Design",
    },
  ];

  const ebooks = [
    {
      id: "e1",
      title: "The Complete Guide to JavaScript",
      author: "Alex Thompson",
      pages: 320,
      rating: 4.6,
      downloads: "45.3K",
      price: "$29",
      thumbnail: "https://picsum.photos/400/300?random=4",
      category: "Programming",
    },
    {
      id: "e2",
      title: "Digital Marketing Strategies",
      author: "Lisa Wang",
      pages: 280,
      rating: 4.8,
      downloads: "32.7K",
      price: "$39",
      thumbnail: "https://picsum.photos/400/300?random=5",
      category: "Marketing",
    },
    {
      id: "e3",
      title: "Machine Learning Basics",
      author: "Dr. Robert Kim",
      pages: 450,
      rating: 4.9,
      downloads: "67.2K",
      price: "$49",
      thumbnail: "https://picsum.photos/400/300?random=6",
      category: "AI/ML",
    },
  ];

  return (
    <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
      <View style={styles.content}>
        {/* Trending Topics */}
        {/* <Animated.View style={[styles.section, trendingAnimatedStyle]}>
          <View style={styles.sectionHeader}>
            <Ionicons
              name="flame-outline"
              size={20}
              color={colors.main}
              style={{ marginRight: 8 }}
            />
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Trending Now
            </Text>
          </View>
          <View style={styles.trendingGrid}>
            {trendingTopics.map((topic, index) => (
              <View
                key={index}
                style={[
                  styles.trendingCard,
                  {
                    backgroundColor: colors.surface,
                  },
                ]}
              >
                <Ionicons
                  name={topic.icon as any}
                  size={20}
                  color={colors.main}
                  style={{ marginBottom: 4 }}
                />
                <Text style={[styles.trendingTitle, { color: colors.text }]}>
                  {topic.title}
                </Text>
                <Text
                  style={[styles.trendingCount, { color: colors.textTertiary }]}
                >
                  {topic.count} dynos
                </Text>
              </View>
            ))}
          </View>
        </Animated.View> */}

        {/* Stats Section */}
        <Animated.View style={[styles.section, statsAnimatedStyle]}>
          <View
            style={[
              styles.statsContainer,
              {
                backgroundColor: colors.surface,
              },
            ]}
          >
            <View style={styles.statsHeader}>
              <View style={styles.statsHeaderImageContainer}>
                <Image
                  source={require("../../../assets/main/kdyno.gif")}
                  style={{ width: 50, height: 50, resizeMode: "cover" }}
                />
              </View>
              <Text style={[styles.statsTitle, { color: colors.text }]}>
                Community Stats
              </Text>
            </View>
            <View style={styles.statsGrid}>
              <View style={styles.statItem}>
                <Ionicons
                  name="person-outline"
                  size={24}
                  color={colors.main}
                  style={{ marginBottom: 4 }}
                />
                <Text style={[styles.statNumber, { color: colors.primary }]}>
                  12.5M+
                </Text>
                <Text
                  style={[styles.statLabel, { color: colors.textTertiary }]}
                >
                  Active Users
                </Text>
              </View>
              <View style={styles.statItem}>
                <Ionicons
                  name="videocam-outline"
                  size={24}
                  color={colors.main}
                  style={{ marginBottom: 4 }}
                />
                <Text style={[styles.statNumber, { color: colors.primary }]}>
                  2.1B+
                </Text>
                <Text
                  style={[styles.statLabel, { color: colors.textTertiary }]}
                >
                  Dynos Created
                </Text>
              </View>
              <View style={styles.statItem}>
                <Ionicons
                  name="heart-outline"
                  size={24}
                  color={colors.main}
                  style={{ marginBottom: 4 }}
                />
                <Text style={[styles.statNumber, { color: colors.primary }]}>
                  98%
                </Text>
                <Text
                  style={[styles.statLabel, { color: colors.textTertiary }]}
                >
                  Satisfaction
                </Text>
              </View>
            </View>
          </View>
        </Animated.View>
        {/* Courses Section */}
        <Animated.View style={[styles.section, coursesAnimatedStyle]}>
          <View style={styles.sectionHeader}>
            <Ionicons
              name="school-outline"
              size={20}
              color={colors.main}
              style={{ marginRight: 8 }}
            />
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Featured Courses
            </Text>
            <TouchableOpacity
              onPress={() =>
                Alert.alert("Coming Soon", "Courses section coming soon!")
              }
              style={{ marginLeft: "auto" }}
            >
              <Text style={[styles.seeAllText, { color: colors.primary }]}>
                See All
              </Text>
            </TouchableOpacity>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.horizontalScroll}
          >
            {courses.map((course) => (
              <TouchableOpacity
                key={course.id}
                style={[
                  styles.courseCard,
                  {
                    backgroundColor: colors.surface,
                  },
                ]}
              >
                <Image
                  source={{ uri: course.thumbnail }}
                  style={styles.courseThumbnail}
                />
                <View style={styles.courseInfo}>
                  <Text
                    style={[styles.courseTitle, { color: colors.text }]}
                    numberOfLines={2}
                  >
                    {course.title}
                  </Text>
                  <Text
                    style={[
                      styles.courseInstructor,
                      { color: colors.textSecondary },
                    ]}
                  >
                    {course.instructor}
                  </Text>
                  <View style={styles.courseMeta}>
                    <View style={styles.courseRating}>
                      <Ionicons name="star" size={12} color={"#ffda59"} />
                      <Text
                        style={[
                          styles.courseRatingText,
                          { color: colors.text },
                        ]}
                      >
                        {course.rating}
                      </Text>
                    </View>
                    <Text
                      style={[
                        styles.courseDuration,
                        { color: colors.textTertiary },
                      ]}
                    >
                      {course.duration}
                    </Text>
                  </View>
                  <View style={styles.courseFooter}>
                    <Text
                      style={[styles.coursePrice, { color: colors.primary }]}
                    >
                      {course.price}
                    </Text>
                    <Text
                      style={[
                        styles.courseStudents,
                        { color: colors.textTertiary },
                      ]}
                    >
                      {course.students} students
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </Animated.View>

        {/* E-books Section */}
        <Animated.View style={[styles.section, ebooksAnimatedStyle]}>
          <View style={styles.sectionHeader}>
            <Ionicons
              name="library-outline"
              size={20}
              color={colors.main}
              style={{ marginRight: 8 }}
            />
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Popular E-books
            </Text>
            <TouchableOpacity
              onPress={() =>
                Alert.alert("Coming Soon", "E-books section coming soon!")
              }
              style={{ marginLeft: "auto" }}
            >
              <Text style={[styles.seeAllText, { color: colors.primary }]}>
                See All
              </Text>
            </TouchableOpacity>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.horizontalScroll}
          >
            {ebooks.map((book) => (
              <TouchableOpacity
                key={book.id}
                style={[
                  styles.ebookCard,
                  {
                    backgroundColor: colors.surface,
                  },
                ]}
              >
                <Image
                  source={{ uri: book.thumbnail }}
                  style={styles.ebookThumbnail}
                />
                <View style={styles.ebookInfo}>
                  <Text
                    style={[styles.ebookTitle, { color: colors.text }]}
                    numberOfLines={2}
                  >
                    {book.title}
                  </Text>
                  <Text
                    style={[
                      styles.ebookAuthor,
                      { color: colors.textSecondary },
                    ]}
                  >
                    {book.author}
                  </Text>
                  <View style={styles.ebookMeta}>
                    <View style={styles.ebookRating}>
                      <Ionicons name="star" size={12} color={"#ffda59"} />
                      <Text
                        style={[styles.ebookRatingText, { color: colors.text }]}
                      >
                        {book.rating}
                      </Text>
                    </View>
                    <Text
                      style={[
                        styles.ebookPages,
                        { color: colors.textTertiary },
                      ]}
                    >
                      {book.pages} pages
                    </Text>
                  </View>
                  <View style={styles.ebookFooter}>
                    <Text
                      style={[styles.ebookPrice, { color: colors.primary }]}
                    >
                      {book.price}
                    </Text>
                    <Text
                      style={[
                        styles.ebookDownloads,
                        { color: colors.textTertiary },
                      ]}
                    >
                      {book.downloads} downloads
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </Animated.View>

        {/* Sign Out Button */}
        {/* <TouchableOpacity
          onPress={handleSignout}
          style={[
            styles.signOutButton,
            {
                 backgroundColor: colors.surface,
            },
          ]}
        >
          <Ionicons
            name="log-out-outline"
            size={20}
            color={colors.text}
            style={{ marginRight: 8 }}
          />
          <Text style={[styles.signOutText, { color: colors.text }]}>
            Sign out
          </Text>
        </TouchableOpacity> */}
      </View>
    </ScrollView>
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
    paddingBottom: 50,
  },
  section: {
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: "Poppins-SemiBold",
  },
  seeAllText: {
    fontSize: 12,
    fontFamily: "Poppins-Medium",
  },
  trendingGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  trendingCard: {
    width: "47%",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  trendingTitle: {
    fontSize: 12,
    fontFamily: "Poppins-SemiBold",
    textAlign: "center",
    marginBottom: 4,
  },
  trendingCount: {
    fontSize: 10,
    fontFamily: "Poppins-Regular",
    textAlign: "center",
  },
  horizontalScroll: {
    marginHorizontal: -24,
    paddingHorizontal: 24,
  },
  courseCard: {
    width: 200,
    marginRight: 16,
    borderRadius: 12,
    overflow: "hidden",
  },
  courseThumbnail: {
    width: "100%",
    height: 120,
  },
  courseInfo: {
    padding: 12,
  },
  courseTitle: {
    fontSize: 12,
    fontFamily: "Poppins-SemiBold",
    marginBottom: 4,
  },
  courseInstructor: {
    fontSize: 10,
    fontFamily: "Poppins-Regular",
    marginBottom: 8,
  },
  courseMeta: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  courseRating: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  courseRatingText: {
    fontSize: 10,
    fontFamily: "Poppins-Medium",
  },
  courseDuration: {
    fontSize: 9,
    fontFamily: "Poppins-Regular",
  },
  courseFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  coursePrice: {
    fontSize: 12,
    fontFamily: "Poppins-SemiBold",
  },
  courseStudents: {
    fontSize: 9,
    fontFamily: "Poppins-Regular",
  },
  ebookCard: {
    width: 160,
    marginRight: 16,
    borderRadius: 12,
    overflow: "hidden",
  },
  ebookThumbnail: {
    width: "100%",
    height: 100,
  },
  ebookInfo: {
    padding: 12,
  },
  ebookTitle: {
    fontSize: 11,
    fontFamily: "Poppins-SemiBold",
    marginBottom: 4,
  },
  ebookAuthor: {
    fontSize: 9,
    fontFamily: "Poppins-Regular",
    marginBottom: 8,
  },
  ebookMeta: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  ebookRating: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  ebookRatingText: {
    fontSize: 9,
    fontFamily: "Poppins-Medium",
  },
  ebookPages: {
    fontSize: 8,
    fontFamily: "Poppins-Regular",
  },
  ebookFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  ebookPrice: {
    fontSize: 11,
    fontFamily: "Poppins-SemiBold",
  },
  ebookDownloads: {
    fontSize: 8,
    fontFamily: "Poppins-Regular",
  },
  statsContainer: {
    borderRadius: 16,
    padding: 20,
  },
  statsHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  statsHeaderImageContainer: {
    width: 50,
    height: 50,
    marginRight: 16,
  },
  statsTitle: {
    fontSize: 14,
    fontFamily: "Poppins-SemiBold",
  },
  statsGrid: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  statItem: {
    alignItems: "center",
  },
  statNumber: {
    fontSize: 16,
    fontFamily: "Poppins-Bold",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 10,
    fontFamily: "Poppins-Regular",
  },
  signOutButton: {
    marginTop: 32,
    borderRadius: 12,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 56,
  },
  signOutText: {
    fontSize: 14,
    fontFamily: "Poppins-SemiBold",
  },
});
