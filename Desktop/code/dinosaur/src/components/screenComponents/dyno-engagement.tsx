import { screenHeight, screenWidth } from "@/src/utils/scaling";
import { Ionicons } from "@expo/vector-icons";
import { useIsFocused } from "@react-navigation/native";
import { BlurView } from "expo-blur";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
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
  View,
} from "react-native";
import {
  Gesture,
  GestureDetector,
  GestureHandlerRootView,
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
  const isFocused = useIsFocused();

  const isVideo = item?.type === "video";
  const isImage = item?.type === "image";
  
  // Create video player for expo-video with validation
  const videoUrl = item?.videoUrl && typeof item.videoUrl === 'string' ? item.videoUrl : null;
  
  const player = useVideoPlayer(
    videoUrl || '',
    (player) => {
      if (videoUrl) {
        player.loop = true;
        player.muted = isMuted;
        if (isVisible && !isStopped) {
          player.play();
        }
      }
    }
  );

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

  const singleTap = Gesture.Tap()
    .maxDuration(250)
    .onStart(() => {
      if (isVideo) handleTogglePlay();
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
      setIsPaused(!isVisible);
      if (!isVisible) {
        setPaused(null);
        setVideoLoaded(false);
        player.pause();
      } else {
        player.play();
      }
    }
  }, [isVisible, isVideo, player]);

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
                    style={styles.videoContainer}
                    contentFit="cover"
                  />
                )}

                {isVisible || preload ? (
                  videoUrl ? (
                    <VideoView
                      player={player}
                      style={styles.videoContainer}
                      allowsFullscreen={false}
                      allowsPictureInPicture={false}
                      nativeControls={false}
                      contentFit="cover"
                    />
                  ) : (
                    <View style={[styles.videoContainer, styles.errorContainer]}>
                      <Text style={styles.errorText}>Video not available</Text>
                    </View>
                  )
                ) : null}
              </>
            ) : (
              <View style={styles.imageDynoContainer}>
                {/* Image section - takes up top portion */}
                <View style={styles.imageSection}>
                  <Image
                    source={{ uri: item?.images[0] }}
                    style={styles.imageContainer}
                    contentFit="cover"
                  />
                  
                  {/* Image overlay with gradient */}
                  <LinearGradient
                    colors={['transparent', 'rgba(0,0,0,0.3)']}
                    style={styles.imageOverlay}
                  />
                  
                  {/* Author info overlay on image */}
                  <View style={styles.imageAuthorInfo}>
                    <View style={styles.authorAvatar}>
                      <Text style={styles.authorInitial}>
                        {item?.author?.username?.[0]?.toUpperCase() || 'U'}
                      </Text>
                    </View>
                    <View style={styles.authorDetails}>
                      <Text style={styles.authorName}>@{item?.author?.username || 'user'}</Text>
                      <Text style={styles.postTime}>2h ago</Text>
                    </View>
                  </View>
                </View>
                
                {/* Content section below image */}
                <View style={styles.contentSection}>
                  {item?.description && (
                    <View style={styles.descriptionContainer}>
                      <Text style={styles.description}>{item.description}</Text>
                    </View>
                  )}
                  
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

      {/* Glass Blur Tab Bar */}
      <View style={styles.glassTabBarContainer}>
        <BlurView intensity={80} tint="dark" style={styles.glassTabBar}>
          <View style={styles.tabBarContent}>
            {/* Video Controls (only for video) */}
            {isVideo && (
              <View style={styles.videoControlsSection}>
                <TouchableOpacity 
                  style={styles.tabBarButton}
                  onPress={handleTogglePlay}
                >
                  <Ionicons
                    name={isPaused ? "play" : "pause"}
                    size={24}
                    color="white"
                  />
                </TouchableOpacity>
          
                <TouchableOpacity 
                  style={styles.tabBarButton}
                  onPress={handleToggleMute}
                >
                  <Ionicons
                    name={isMuted ? "volume-mute" : "volume-high"}
                    size={24}
                    color="white"
                  />
                </TouchableOpacity>
              </View>
            )}

            {/* Engagement Buttons */}
            <View style={styles.engagementSection}>
              <TouchableOpacity
                style={styles.tabBarButton}
                onPress={() => {}}
              >
                <Ionicons
                  name="heart-outline"
                  size={24}
                  color="white"
                />
                <Text style={styles.buttonText}>{item?.likes || 0}</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.tabBarButton}
                onPress={handleDynoShare}
              >
                <Ionicons
                  name="share-outline"
                  size={24}
                  color="white"
                />
                <Text style={styles.buttonText}>Share</Text>
              </TouchableOpacity>
            </View>
          </View>
        </BlurView>
      </View>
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
    flex: 1,
    backgroundColor: "#000",
  },
  videoContainer: {
    height: screenHeight,
    width: screenWidth,
    position: "absolute",
    top: 0,
    left: 0,
    backgroundColor: "#000",
  },
  glassTabBarContainer: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 20 : 10,
    left: 20,
    right: 20,
    zIndex: 10,
  },
  glassTabBar: {
    borderRadius: 25,
    overflow: 'hidden',
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  tabBarContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 20,
    minHeight: 60,
  },
  videoControlsSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    flex: 1,
  },
  engagementSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    flex: 1,
    justifyContent: 'flex-end',
  },
  tabBarButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.1)',
    minWidth: 50,
    minHeight: 40,
    gap: 6,
  },
  buttonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '500',
  },
  imageDynoContainer: {
    width: screenWidth,
    height: screenHeight,
    flex: 1,
    backgroundColor: '#fff',
  },
  imageSection: {
    width: screenWidth,
    height: screenHeight * 0.6, // Takes up 60% of screen height
    position: 'relative',
  },
  imageContainer: {
    width: '100%',
    height: '100%',
  },
  imageOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: screenHeight * 0.15, // Smaller gradient overlay
  },
  imageAuthorInfo: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  contentSection: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
    paddingBottom: 100, // Space for engagement buttons
  },
  descriptionContainer: {
    marginBottom: 20,
  },
  authorInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  authorAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#a9c2eb',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  authorInitial: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  authorDetails: {
    flex: 1,
  },
  authorName: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  postTime: {
    color: 'rgba(255,255,255,0.7)',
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
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: "#f0f8ff",
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    alignSelf: 'flex-start',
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
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#333',
  },
  errorText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
  },
});
