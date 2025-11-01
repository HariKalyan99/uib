import { screenHeight, screenWidth } from "@/src/utils/scaling";
import { Ionicons } from "@expo/vector-icons";
import { useIsFocused } from "@react-navigation/native";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { VideoView, useVideoPlayer } from "expo-video";
import LottieView from "lottie-react-native";
import React, { FC, memo, useCallback, useEffect, useState } from "react";
import {
  Linking,
  Platform,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import {
  Gesture,
  GestureDetector,
  GestureHandlerRootView
} from "react-native-gesture-handler";
import DoubleTapAnim from "../../../assets/animations/heart.json";

interface DynoProps {
  item: any;
  isVisible: boolean;
  preload: boolean;
}

const Dynos: FC<DynoProps> = ({ item, isVisible, preload }) => {
  const [paused, setPaused] = useState<string | null>(null);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [videoLoaded, setVideoLoaded] = useState<boolean>(false);
  const [showLikeAnim, setShowLikeAnim] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isStopped, setIsStopped] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [showControls, setShowControls] = useState<boolean>(false);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragProgress, setDragProgress] = useState<number>(0);
  const [progressBarWidth, setProgressBarWidth] = useState<number>(300);
  const isFocused = useIsFocused();

  const isVideo = item?.type === "video";
  const isImage = item?.type === "image";

  // Create video player for expo-video with validation
  const videoUrl =
    item?.videoUrl && typeof item.videoUrl === "string" ? item.videoUrl : null;

  const player = useVideoPlayer(videoUrl || "", (player) => {
    if (videoUrl) {
      player.loop = true;
      player.muted = isMuted;
      // Don't auto-play here, let the useEffect handle it
    }
  });

  // Add video player event listeners
  useEffect(() => {
    if (isVideo && player) {
      const updateTime = () => {
        setCurrentTime(player.currentTime || 0);
      };

      const updateDuration = () => {
        setDuration(player.duration || 0);
      };

      const onStatusChange = () => {
        updateDuration();
        // Set video loaded when status changes to ready
        if (player.status === 'readyToPlay') {
          setVideoLoaded(true);
        }
      };

      // Listen to time updates
      const interval = setInterval(updateTime, 1000);
      
      // Listen to status changes
      player.addListener('statusChange', onStatusChange);
      
      return () => {
        clearInterval(interval);
        player.removeListener('statusChange', onStatusChange);
      };
    }
  }, [isVideo, player]);

  const handleDoubleTapLike = useCallback(() => {
    setShowLikeAnim(true);
    setTimeout(() => {
      setShowLikeAnim(false);
    }, 1200);
  }, []);

  const handleTogglePlay = useCallback(() => {
    if (isVideo && player) {
      let currentState = !paused ? "paused" : "play";
      setIsPaused(!isPaused);
      setPaused(currentState);
      setIsStopped(false);

      if (currentState === "paused") {
        player.pause();
      } else {
        player.play();
      }

      setTimeout(() => {
        if (currentState === "play") setPaused(null);
      }, 100);
    }
  }, [paused, isPaused, isVideo, player]);

  const handleStop = useCallback(() => {
    if (isVideo && player) {
      player.pause();
      setIsPaused(true);
      setPaused("paused");
      setIsStopped(true);
    }
  }, [isVideo, player]);

  const handleToggleMute = useCallback(() => {
    if (isVideo && player) {
      const newMutedState = !isMuted;
      setIsMuted(newMutedState);
      player.muted = newMutedState;
    }
  }, [isMuted, isVideo, player]);

  const handleSeek = useCallback((time: number) => {
    if (isVideo && player) {
      player.currentTime = time;
      setCurrentTime(time);
    }
  }, [isVideo, player]);

  const handleShowControls = useCallback(() => {
    setShowControls(true);
    setTimeout(() => {
      setShowControls(false);
    }, 3000);
  }, []);

  const handleProgressBarPress = useCallback((event: any) => {
    if (isVideo && player && duration > 0) {
      const { locationX } = event.nativeEvent;
      const progressBarWidth = event.currentTarget.offsetWidth || 300; // fallback width
      const seekTime = (locationX / progressBarWidth) * duration;
      handleSeek(seekTime);
    }
  }, [isVideo, player, duration, handleSeek]);

  // Pan gesture for dragging progress bar
  const panGesture = Gesture.Pan()
    .onStart((event) => {
      setIsDragging(true);
      if (duration > 0 && progressBarWidth > 0) {
        const progress = Math.max(0, Math.min(1, event.x / progressBarWidth));
        setDragProgress(progress);
      }
    })
    .onUpdate((event) => {
      if (duration > 0 && progressBarWidth > 0) {
        const progress = Math.max(0, Math.min(1, event.x / progressBarWidth));
        setDragProgress(progress);
      }
    })
    .onEnd(() => {
      if (duration > 0) {
        const seekTime = dragProgress * duration;
        handleSeek(seekTime);
      }
      setIsDragging(false);
      setDragProgress(0);
    })
    .runOnJS(true);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Update player muted state when isMuted changes
  useEffect(() => {
    if (isVideo && player) {
      player.muted = isMuted;
    }
  }, [isMuted, isVideo, player]);

  const singleTap = Gesture.Tap()
    .maxDuration(250)
    .onStart(() => {
      if (isVideo) {
        handleTogglePlay();
      }
    })
    .runOnJS(true);

  const doubleTap = Gesture.Tap()
    .maxDuration(250)
    .numberOfTaps(2)
    .onStart(() => {
      handleDoubleTapLike();
    })
    .runOnJS(true);

  useEffect(() => {
    if (isVideo && player) {
      if (!isVisible) {
        setIsPaused(true);
        setPaused("paused");
        setVideoLoaded(false);
        player.pause();
      } else if (isVisible && !isStopped) {
        setIsPaused(false);
        setPaused(null);
        player.play();
      }
    }
  }, [isVisible, isVideo, player, isStopped]);

  useEffect(() => {
    if (isVideo && player) {
      if (!isFocused) {
        setIsPaused(true);
        player.pause();
      }
      if (isFocused && isVisible) {
        setIsPaused(false);
        player.play();
      }
    }
  }, [isFocused, isVisible, isVideo, player]);

  const handleVideoLoad = () => {
    setVideoLoaded(true);
  };

  const handleDynoShare = () => {
    const dynoUrl = `${
      Platform.OS == "android" ? "http://localhost:3000" : "dyno:/"
    }/share/dynos/${item.id}`;
    const message = `Hey, Checkout this reel: ${dynoUrl}`;
    Share.share({ message }).catch((error) =>
      console.log("Share Error", error)
    );
  };

  const handleOpenLink = () => {
    if (item?.link) {
      Linking.openURL(item.link).catch((err) =>
        console.error("Failed to open URL:", err)
      );
    }
  };

  return (
    <View style={styles.container}>
      <GestureHandlerRootView className="flex-1">
        <GestureDetector gesture={Gesture.Exclusive(doubleTap, singleTap)}>
          <View style={isVideo ? styles.videoContainer : styles.imageContainer}>
            {isVideo ? (
              <>
                {!videoLoaded && (
                  <Image
                    source={{ uri: item?.thumbnailUrl }}
                    style={[styles.videoContainer, styles.thumbnailImage]}
                    contentFit="cover"
                  />
                )}

                {isVisible || preload ? (
                  videoUrl ? (
                    <VideoView
                      player={player}
                      style={[styles.videoContainer, styles.videoView]}
                      allowsFullscreen={false}
                      allowsPictureInPicture={false}
                      nativeControls={false}
                      contentFit="cover"
                    />
                  ) : (
                    <View
                      style={[styles.videoContainer, styles.errorContainer]}
                    >
                      <Text style={styles.errorText}>Video not available</Text>
                    </View>
                  )
                ) : null}
              </>
            ) : (
              <View style={styles.imageDynoContainer}>
                {/* Clickable Image and Content section */}
                <TouchableOpacity
                  activeOpacity={1}
                  onPress={() => {
                    const postUrl = item?.link || "https://www.bbc.com/news/science-environment";
                    Linking.openURL(postUrl).catch((err) =>
                      console.error("Failed to open URL:", err)
                    );
                  }}
                >
                  {/* Image section - takes up top portion */}
                  <View style={styles.imageSection}>
                    <Image
                      source={{ uri: item?.images[0] }}
                      style={styles.imageContainer}
                      contentFit="cover"
                    />

                    {/* Image overlay with gradient */}
                    <LinearGradient
                      colors={["transparent", "rgba(0,0,0,0.3)"]}
                      style={styles.imageOverlay}
                    />

                    {/* Dyno Logo - left bottom corner */}
                    <View style={styles.dynoLogoContainer}>
                      {/* <Image
                        source={require("../../../assets/main/kdyno.png")}
                        style={styles.dynoLogo}
                        contentFit="contain"
                      /> */}
                      <Image source={require("../../../assets/main/kdyno.png")} style={styles.dynoLogo} />
                    </View>

                    {/* Engagement buttons in white container - right bottom corner */}
                    <View style={styles.imageEngagementContainer}>
                      {/* Like Button */}
                      <TouchableOpacity style={styles.imageActionButton} onPress={() => {}}>
                        <Ionicons name="heart-outline" size={20} color="#333" />
                      </TouchableOpacity>

                      {/* Share Button */}
                      <TouchableOpacity style={styles.imageActionButton} onPress={handleDynoShare}>
                        <Ionicons name="share-social-outline" size={20} color="#333" />
                      </TouchableOpacity>
                    </View>
                  </View>

                  {/* Content section below image */}
                  <View style={styles.contentSection}>
                    {/* Heading */}
                    <Text style={styles.postHeading}>
                      {"Nature & Wildlife Photography"}
                    </Text>
                    
                    {/* Description */}
                    <Text style={styles.postDescription} numberOfLines={15}>
                      {"An incredible journey through breathtaking landscapes and stunning wildlife encounters that will leave you speechless. From the moment the sun rises over the misty mountains to the golden hour when nature reveals its most magical colors, every second is a testament to the beauty of our world. The wildlife here moves with grace and purpose, perfectly adapted to their environments. Observe the intricate patterns of life unfolding in real-time, from the smallest insects to majestic creatures roaming freely across vast plains. This experience captures the essence of wilderness photography, where patience meets opportunity and timing is everything. Each frame tells a story of survival, beauty, and the delicate balance of ecosystems. The landscapes shift from dense forests to open meadows, from rushing rivers to serene lakes that mirror the sky. Every turn presents a new perspective, a fresh angle to appreciate the natural world. These moments remind us of the importance of conservation and our responsibility to protect these pristine environments for future generations. The journey continues as we explore hidden valleys and climb to breathtaking viewpoints that few have witnessed. This is more than just photography; it's a celebration of life itself."}
                    </Text>
                    
                    {/* Metadata: Time | Author | Tags */}
                    <View style={styles.postMetadata}>
                      <Text style={styles.metadataText}>2h ago</Text>
                      <Text style={styles.metadataSeparator}>|</Text>
                      <Text style={styles.metadataText}>@{item?.author?.username || "user"}</Text>
                      <Text style={styles.metadataSeparator}>|</Text>
                      <Text style={styles.metadataTags}>
                        {item?.author?.interests?.slice(0, 2).map((tag: string) => `#${tag.toLowerCase()}`).join(' ') || "#nature #photography"}
                      </Text>
                    </View>
                    
                    {/* External link */}
                    {item?.link && (
                      <TouchableOpacity
                        style={styles.linkBox}
                        onPress={handleOpenLink}
                      >
                        <Ionicons name="open-outline" size={16} color="#1e90ff" />
                        <Text style={styles.linkText}>Open in Browser</Text>
                      </TouchableOpacity>
                    )}
                  </View>
                </TouchableOpacity>

                {/* Description Preview - Below content section */}
                <TouchableOpacity
                  style={styles.descriptionPreviewContainer}
                  onPress={() => router.push("/dyno-description")}
                  activeOpacity={0.8}
                >
                  <Text style={styles.descriptionPreviewText} numberOfLines={2}>
                    {item?.description || "Discover breathtaking landscapes and stunning wildlife. An unforgettable experience."}
                  </Text>
                  <Text style={styles.readMoreLink}>...read more</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </GestureDetector>
      </GestureHandlerRootView>

      {/* Like animation */}
      {showLikeAnim && (
        <View style={styles.lottieContainer}>
          <LottieView
            style={styles.lottie}
            source={DoubleTapAnim}
            autoPlay
            loop={false}
          />
        </View>
      )}

      {/* Play/Pause indicator for video */}
      {isVideo && paused !== null && (
        <View style={styles.playPauseButton}>
          <Ionicons
            name={paused === "paused" ? "pause" : "play"}
            size={50}
            color="white"
          />
        </View>
      )}

      {/* Bottom Left - Profile & Description - Only for videos */}
      {isVideo && (
        <View style={styles.bottomLeftContainer}>
          {/* Profile Info - Horizontal */}
          <TouchableOpacity
            style={styles.profileInfoRow}
            onPress={() => router.push("/dyno-profile")}
            activeOpacity={0.8}
          >
            <View style={styles.profileAvatar}>
              <Text style={styles.profileInitial}>
                {item?.author?.username?.[0]?.toUpperCase() || "U"}
              </Text>
            </View>
            <View style={styles.profileDetails}>
              <Text style={styles.profileName}>
                @{item?.author?.username || "user"}
              </Text>
              <Text style={styles.profileTime}>2h ago</Text>
            </View>
          </TouchableOpacity>

          {/* Description - One line with read more */}
          {item?.description && (
            <TouchableOpacity
              style={styles.descriptionContainer}
              onPress={() => router.push("/dyno-description")}
              activeOpacity={0.8}
            >
              <Text style={styles.descriptionText} numberOfLines={1}>
                {item.description}
              </Text>
              <Text style={styles.readMoreText}>...more</Text>
            </TouchableOpacity>
          )}

        </View>
      )}

      {/* Vertical Action Buttons - Right Side - Only for videos */}
      {isVideo && (
        <View style={styles.rightActionsContainer}>
          {/* Video Controls */}
          <TouchableOpacity
            style={styles.actionButton}
            onPress={handleTogglePlay}
          >
            <View style={styles.actionButtonCircle}>
              <Ionicons
                name={isPaused ? "play" : "pause"}
                size={24}
                color="white"
              />
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={handleToggleMute}
          >
            <View style={styles.actionButtonCircle}>
              <Ionicons
                name={isMuted ? "volume-mute" : "volume-high"}
                size={24}
                color="white"
              />
            </View>
          </TouchableOpacity>

          {/* Like Button */}
          <TouchableOpacity style={styles.actionButton} onPress={() => {}}>
            <View style={styles.actionButtonCircle}>
              <Ionicons name="heart-outline" size={28} color="white" />
            </View>
            <Text style={styles.actionButtonText}>{item?.likes || 0}</Text>
          </TouchableOpacity>

          {/* Share Button */}
          <TouchableOpacity style={styles.actionButton} onPress={handleDynoShare}>
            <View style={styles.actionButtonCircle}>
              <Ionicons name="share-social-outline" size={26} color="white" />
            </View>
            <Text style={styles.actionButtonText}>Share</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Bottom Progress Bar - YouTube Shorts Style */}
      {isVideo && (
        <View style={styles.bottomProgressContainer}>
          <GestureDetector gesture={panGesture}>
            <View 
              style={styles.bottomProgressBar}
              onLayout={(event) => {
                const { width } = event.nativeEvent.layout;
                setProgressBarWidth(width);
              }}
            >
              <TouchableOpacity
                style={styles.bottomProgressBarInner}
                onPress={(event) => {
                  if (duration > 0) {
                    const { locationX } = event.nativeEvent;
                    const progress = Math.max(0, Math.min(1, locationX / progressBarWidth));
                    const seekTime = progress * duration;
                    handleSeek(seekTime);
                  }
                }}
                activeOpacity={0.8}
              >
                <View 
                  style={[
                    styles.bottomProgressFill, 
                    { 
                      width: `${duration > 0 ? (isDragging ? dragProgress * 100 : (currentTime / duration) * 100) : 0}%` 
                    }
                  ]} 
                />
                <View 
                  style={[
                    styles.bottomProgressThumb,
                    { 
                      left: `${duration > 0 ? (isDragging ? dragProgress * 100 : (currentTime / duration) * 100) : 0}%` 
                    }
                  ]} 
                />
              </TouchableOpacity>
            </View>
          </GestureDetector>
        </View>
      )}

    </View>
  );
};

const areEqual = (prevProps: DynoProps, nextProps: DynoProps) => {
  return (
    prevProps?.item?.id === nextProps?.item?.id &&
    prevProps?.isVisible === nextProps?.isVisible
  );
};

export default memo(Dynos, areEqual);

const styles = StyleSheet.create({
  container: {
    height: screenHeight,
    width: screenWidth,
    backgroundColor: "#000",
  },
  videoContainer: {
    height: screenHeight,
    width: screenWidth,
    backgroundColor: "#000",
  },
  bottomLeftContainer: {
    position: "absolute",
    left: 16,
    bottom: Platform.OS === "ios" ? 100 : 80,
    right: 20,
    zIndex: 10,
    gap: 8,
  },
  profileInfoRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  profileAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.25)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.4)",
  },
  profileInitial: {
    color: "white",
    fontSize: 14,
    fontWeight: "bold",
  },
  profileDetails: {
    flexDirection: "column",
    justifyContent: "center",
  },
  profileName: {
    color: "white",
    fontSize: 14,
    fontWeight: "700",
    textShadowColor: "rgba(0,0,0,0.8)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  profileTime: {
    color: "rgba(255,255,255,0.9)",
    fontSize: 11,
    marginTop: 2,
    textShadowColor: "rgba(0,0,0,0.8)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  descriptionContainer: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
  },
  descriptionText: {
    color: "white",
    fontSize: 13,
    fontWeight: "400",
    flex: 1,
    textShadowColor: "rgba(0,0,0,0.8)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  readMoreText: {
    color: "rgba(255,255,255,0.9)",
    fontSize: 13,
    fontWeight: "600",
    marginLeft: 4,
    textShadowColor: "rgba(0,0,0,0.8)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  rightActionsContainer: {
    position: "absolute",
    right: 12,
    bottom: Platform.OS === "ios" ? 140 : 120,
    zIndex: 10,
    flexDirection: "column",
    alignItems: "center",
    gap: 16,
  },
  actionButton: {
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },
  actionButtonCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "rgba(0,0,0,0.1)",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 5,
  },
  actionButtonText: {
    color: "white",
    fontSize: 11,
    fontWeight: "600",
    textShadowColor: "rgba(0,0,0,0.8)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  imageDynoContainer: {
    width: screenWidth,
    height: screenHeight,
    backgroundColor: "#fff",
  },
  imageSection: {
    width: screenWidth,
    height: screenHeight * 0.3, // Takes up 30% of screen height
    position: "relative",
  },
  imageContainer: {
    width: "100%",
    height: "100%",
  },
  imageOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: screenHeight * 0.15, // Smaller gradient overlay
  },
  dynoLogoContainer: {
    position: "absolute",
    bottom: -16,
    left: 16,
    padding: 4,
    backgroundColor: "rgba(255, 255, 255, 1)",
    borderRadius: 20,
    paddingHorizontal: 10,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    elevation: 3,
    zIndex: 100,
  },
  dynoLogoText: {
    color: "#000",
    fontSize: 13,
    fontWeight: "600",
  },
  dynoLogo: {
    width: 30,
    height: 30,
  },
  imageEngagementContainer: {
    position: "absolute",
    bottom: -14,
    right: 16,
    backgroundColor: "rgba(255, 255, 255, 1)",
    borderRadius: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 8,
    paddingHorizontal: 10,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    elevation: 3,
    zIndex: 100,
    gap: 8,
  },
  imageActionButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  imageActionText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#333",
  },
  imageAuthorInfo: {
    position: "absolute",
    bottom: 20,
    left: 20,
    right: 20,
    flexDirection: "row",
    alignItems: "center",
  },
  contentSection: {
    padding: 16,
    backgroundColor: "#fff",
    paddingBottom: 12,
  },
  postHeading: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: 8,
    lineHeight: 24,
  },
  postDescription: {
    fontSize: 14,
    fontWeight: "400",
    color: "#121212",
    lineHeight: 20,
    marginBottom: 12,
  },
  postMetadata: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
    flexWrap: "wrap",
    gap: 8,
  },
  metadataText: {
    fontSize: 13,
    fontWeight: "500",
    color: "#666",
  },
  metadataSeparator: {
    fontSize: 13,
    color: "#ccc",
    marginHorizontal: 4,
  },
  metadataTags: {
    fontSize: 13,
    fontWeight: "500",
    color: "#1e90ff",
  },
  descriptionPreviewContainer: {
    backgroundColor: "#f8f9fa",
    borderRadius: 10,
    padding: 12,
    marginHorizontal: 16,
    marginTop: 4,
    marginBottom: Platform.OS === "ios" ? 100 : 80, // Space for bottom tab bar
    borderLeftWidth: 3,
    borderLeftColor: "#1e90ff",
  },
  descriptionPreviewText: {
    fontSize: 13,
    fontWeight: "400",
    color: "#333",
    lineHeight: 18,
    marginBottom: 2,
  },
  readMoreLink: {
    fontSize: 13,
    fontWeight: "600",
    color: "#1e90ff",
  },
  authorInfo: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  authorAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#a9c2eb",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  authorInitial: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
  authorDetails: {
    flex: 1,
  },
  authorName: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  postTime: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 12,
    marginTop: 2,
  },
  playPauseButton: {
    position: "absolute",
    top: "47%",
    left: "44%",
    opacity: 0.7,
  },
  lottieContainer: {
    width: "100%",
    height: "100%",
    position: "absolute",
    justifyContent: "center",
    alignItems: "center",
  },
  lottie: {
    width: "100%",
    height: "100%",
  },
  linkBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f0f8ff",
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    alignSelf: "flex-start",
    marginTop: 8,
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  linkText: {
    color: "#1e90ff",
    fontSize: 14,
    fontWeight: "600",
    marginLeft: 6,
  },
  description: {
    color: "#333",
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "500",
  },
  errorContainer: {
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#333",
  },
  errorText: {
    color: "white",
    fontSize: 16,
    fontWeight: "500",
  },
  timeText: {
    color: "white",
    fontSize: 11,
    fontWeight: "600",
    marginLeft: 12,
    opacity: 0.9,
  },
  bottomProgressContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 4,
    zIndex: 9999,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 20,
    marginBottom: Platform.OS === "ios" ? 65 : 75,
  },
  bottomProgressBar: {
    height: "100%",
    backgroundColor: "rgba(255,255,255,0.2)",
    position: "relative",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 4,
  },
  bottomProgressBarInner: {
    height: "100%",
    width: "100%",
    position: "relative",
  },
  bottomProgressFill: {
    height: "100%",
    backgroundColor: "#1e90ff",
    position: "absolute",
    top: 0,
    left: 0,
  },
  bottomProgressThumb: {
    position: "absolute",
    top: -4,
    width: 10,
    height: 10,
    borderRadius: 7,
    backgroundColor: "#1e90ff",
    transform: [{ translateX: -7 }],
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 3,
    elevation: 25,
    borderColor: "white",
    zIndex: 10000,
  },
  thumbnailImage: {
    position: "absolute",
    zIndex: 1,
  },
  videoView: {
    position: "absolute",
    zIndex: 2,
  },
});
