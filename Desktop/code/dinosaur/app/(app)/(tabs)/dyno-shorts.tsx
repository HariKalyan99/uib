import CustomView from "@/src/common/custom-view";
import Dynos from "@/src/components/screenComponents/dynos";
import { screenHeight } from "@/src/utils/scaling";
import { Ionicons } from "@expo/vector-icons";
import { useRoute } from "@react-navigation/native";
import { router } from "expo-router";
import { debounce } from "lodash";
import React, {
  FC,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  FlatList,
  Platform,
  StyleSheet,
  TouchableOpacity,
  View,
  ViewToken
} from "react-native";
import { useTheme } from "../../../src/contexts/ThemeContext";

interface User {
  id: string;
  username: string;
  avatar: string;
  interests: string[];
}
type Author = {
  id: string;
  username: string;
  avatar: string;
  interests: string[];
};

type VideoPost = {
  id: string;
  type: "video";
  videoUrl: string;
  thumbnailUrl: string;
  title: string;
  description: string;
  author: Author;
  likes: number;
  comments: number;
  shares: number;
  duration: number;
  createdAt: string;
};

type ImagePost = {
  id: string;
  type: "image";
  images: string[];
  title: string;
  description: string;
  author: Author;
  likes: number;
  comments: number;
  shares: number;
  createdAt: string;
};

type Post = VideoPost | ImagePost;
const mockPosts: Post[] = [
  {
    id: "1",
    type: "video",
    videoUrl:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    thumbnailUrl:
      "https://images.pexels.com/photos/1851164/pexels-photo-1851164.jpeg?auto=compress&cs=tinysrgb&w=400",
    title: "Amazing Tech Review",
    description: "Check out this incredible new gadget! #tech #review",
    author: {
      id: "1",
      username: "techguru",
      avatar:
        "https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=150",
      interests: ["Technology", "Gaming"],
    },
    likes: 1240,
    comments: 89,
    shares: 45,
    duration: 596,
    createdAt: "2024-01-15T10:30:00Z",
  },
  {
    id: "13",
    type: "image",
    images: [
      "https://images.pexels.com/photos/414612/pexels-photo-414612.jpeg",
      "https://images.pexels.com/photos/1704120/pexels-photo-1704120.jpeg",
    ],
    title: "Nature Album",
    description: "Hiking through the forest 🍃🌲 #nature #hiking #freshair",
    author: {
      id: "13",
      username: "outdoor_jane",
      avatar:
        "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg",
      interests: ["Travel", "Nature"],
    },
    likes: 834,
    comments: 102,
    shares: 34,
    createdAt: "2024-01-14T18:00:00Z",
  },
  {
    id: "14",
    type: "image",
    images: [
      "https://images.pexels.com/photos/3184183/pexels-photo-3184183.jpeg",
      "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg",
      "https://images.pexels.com/photos/3184408/pexels-photo-3184408.jpeg",
    ],
    title: "Startup Grind",
    description:
      "Pitch day 🚀 Which idea would you invest in? #startuplife #hustle",
    author: {
      id: "14",
      username: "founder_mike",
      avatar:
        "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg",
      interests: ["Business", "Technology"],
    },
    likes: 2031,
    comments: 276,
    shares: 121,
    createdAt: "2024-01-13T16:30:00Z",
  },
  {
    id: "15",
    type: "image",
    images: [
      "https://images.pexels.com/photos/2313686/pexels-photo-2313686.jpeg",
    ],
    title: "Street Art Vibes",
    description: "Spotted this mural downtown 🎨 #art #streetvibes",
    author: {
      id: "15",
      username: "urban_artist",
      avatar:
        "https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg",
      interests: ["Art", "Photography"],
    },
    likes: 1560,
    comments: 245,
    shares: 67,
    createdAt: "2024-01-12T14:45:00Z",
  },
  {
    id: "2",
    type: "video",
    videoUrl:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    thumbnailUrl:
      "https://images.pexels.com/photos/2280549/pexels-photo-2280549.jpeg?auto=compress&cs=tinysrgb&w=400",
    title: "Epic Basketball Shot",
    description:
      "You won't believe this incredible shot! 🏀 #basketball #amazing",
    author: {
      id: "2",
      username: "sportsfan",
      avatar:
        "https://images.pexels.com/photos/1310522/pexels-photo-1310522.jpeg?auto=compress&cs=tinysrgb&w=150",
      interests: ["Sports", "Fitness"],
    },
    likes: 2890,
    comments: 156,
    shares: 78,
    duration: 653,
    createdAt: "2024-01-15T09:15:00Z",
  },
  {
    id: "3",
    type: "video",
    videoUrl:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
    thumbnailUrl:
      "https://images.pexels.com/photos/2698519/pexels-photo-2698519.jpeg?auto=compress&cs=tinysrgb&w=400",
    title: "Street Food Tour",
    description:
      "Exploring the most delicious street food in the city 🌮🍜 #foodie #travel",
    author: {
      id: "3",
      username: "foodlover",
      avatar:
        "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150",
      interests: ["Food", "Travel"],
    },
    likes: 1765,
    comments: 234,
    shares: 89,
    duration: 888,
    createdAt: "2024-01-14T20:45:00Z",
  },
  {
    id: "4",
    type: "video",
    videoUrl:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
    thumbnailUrl:
      "https://images.pexels.com/photos/374710/pexels-photo-374710.jpeg?auto=compress&cs=tinysrgb&w=400",
    title: "Drone Views",
    description: "Breathtaking drone shots of the mountains 🏔️ #travel #drone",
    author: {
      id: "4",
      username: "traveler",
      avatar:
        "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150",
      interests: ["Travel", "Photography"],
    },
    likes: 3120,
    comments: 401,
    shares: 189,
    duration: 734,
    createdAt: "2024-01-14T15:20:00Z",
  },
  {
    id: "5",
    type: "video",
    videoUrl:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/VolkswagenGTIReview.mp4",
    thumbnailUrl:
      "https://images.pexels.com/photos/305070/pexels-photo-305070.jpeg?auto=compress&cs=tinysrgb&w=400",
    title: "Car Review",
    description: "Testing the new Volkswagen GTI 🚗💨 #cars #review",
    author: {
      id: "5",
      username: "carenthusiast",
      avatar:
        "https://images.pexels.com/photos/1704120/pexels-photo-1704120.jpeg?auto=compress&cs=tinysrgb&w=150",
      interests: ["Cars", "Technology"],
    },
    likes: 950,
    comments: 112,
    shares: 54,
    duration: 441,
    createdAt: "2024-01-14T12:00:00Z",
  },
  {
    id: "6",
    type: "video",
    videoUrl:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4",
    thumbnailUrl:
      "https://images.pexels.com/photos/21014/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=400",
    title: "Crypto Bull Run",
    description:
      "Is this the start of the next crypto bull run? 📈🚀 #crypto #bitcoin",
    author: {
      id: "6",
      username: "cryptobro",
      avatar:
        "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150",
      interests: ["Finance", "Technology"],
    },
    likes: 1876,
    comments: 198,
    shares: 102,
    duration: 521,
    createdAt: "2024-01-13T22:15:00Z",
  },
  {
    id: "7",
    type: "video",
    videoUrl:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
    thumbnailUrl:
      "https://images.pexels.com/photos/358070/pexels-photo-358070.jpeg?auto=compress&cs=tinysrgb&w=400",
    title: "Off-Road Adventure",
    description: "Taking the Subaru Outback off-road 🏞️ #adventure #cars",
    author: {
      id: "7",
      username: "adventurer",
      avatar:
        "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=150",
      interests: ["Adventure", "Cars"],
    },
    likes: 1432,
    comments: 165,
    shares: 75,
    duration: 678,
    createdAt: "2024-01-13T18:45:00Z",
  },
  {
    id: "8",
    type: "video",
    videoUrl:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    thumbnailUrl:
      "https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg?auto=compress&cs=tinysrgb&w=400",
    title: "Cooking with Fire",
    description:
      "Trying out some campfire recipes 🔥🍲 #cooking #outdoors #camping",
    author: {
      id: "8",
      username: "chefoutdoors",
      avatar:
        "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg",
      interests: ["Food", "Outdoors"],
    },
    likes: 982,
    comments: 121,
    shares: 43,
    duration: 377,
    createdAt: "2024-01-13T15:10:00Z",
  },
  {
    id: "9",
    type: "video",
    videoUrl:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    thumbnailUrl:
      "https://images.pexels.com/photos/164634/pexels-photo-164634.jpeg?auto=compress&cs=tinysrgb&w=400",
    title: "Joyride",
    description: "Late night drive through the city 🚘🌃 #cars #citylife",
    author: {
      id: "9",
      username: "nightdriver",
      avatar:
        "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg",
      interests: ["Cars", "Lifestyle"],
    },
    likes: 1450,
    comments: 132,
    shares: 56,
    duration: 289,
    createdAt: "2024-01-12T23:20:00Z",
  },
  {
    id: "10",
    type: "video",
    videoUrl:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
    thumbnailUrl:
      "https://images.pexels.com/photos/210186/pexels-photo-210186.jpeg?auto=compress&cs=tinysrgb&w=400",
    title: "Ice Meltdown",
    description: "Melting experiments 🧊🔥 #science #fun",
    author: {
      id: "10",
      username: "sciencenerd",
      avatar:
        "https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg",
      interests: ["Science", "Education"],
    },
    likes: 678,
    comments: 89,
    shares: 23,
    duration: 410,
    createdAt: "2024-01-12T20:00:00Z",
  },
  {
    id: "11",
    type: "video",
    videoUrl:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    thumbnailUrl:
      "https://images.pexels.com/photos/338515/pexels-photo-338515.jpeg?auto=compress&cs=tinysrgb&w=400",
    title: "Ocean Escape",
    description: "Relaxing by the sea 🌊 #ocean #beach",
    author: {
      id: "11",
      username: "beachlover",
      avatar:
        "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg",
      interests: ["Travel", "Relaxation"],
    },
    likes: 2001,
    comments: 221,
    shares: 98,
    duration: 533,
    createdAt: "2024-01-12T17:10:00Z",
  },
  {
    id: "12",
    type: "video",
    videoUrl:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    thumbnailUrl:
      "https://images.pexels.com/photos/1591447/pexels-photo-1591447.jpeg?auto=compress&cs=tinysrgb&w=400",
    title: "Funny Moments",
    description: "Laughs guaranteed 😂 #funny #comedy",
    author: {
      id: "12",
      username: "comedian",
      avatar:
        "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg",
      interests: ["Comedy", "Entertainment"],
    },
    likes: 3567,
    comments: 420,
    shares: 176,
    duration: 600,
    createdAt: "2024-01-12T14:30:00Z",
  },

  // --- IMAGE POSTS ---
];

interface RouteProp {
  data?: string | any[];
}

const Dynoshorts: FC = () => {
  // const windowWidth = Dimensions.get('window').width;
  // const windowHeight = Dimensions.get('window').height;

  // const dispatch = useAppDispatch();
  const route = useRoute();
  const { colors, isDark } = useTheme();

  const routeParams = route?.params as RouteProp;

  const [loading, setLoading] = useState(false);
  const [offset, setOffset] = useState(0);
  const [data, setData] = useState<any[]>(mockPosts);
  const [hasMore, setHasMore] = useState(true);
  const [currentVisibleIndex, setCurrentVisibleIndex] = useState<number>(0);

  const onViewableItemsChanged = useRef(
    debounce(({ viewableItems }: { viewableItems: Array<ViewToken> }) => {
      if (viewableItems.length > 0) {
        setCurrentVisibleIndex(viewableItems[0].index || 0);
      }
    }, 100)
  ).current;

  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 80,
  }).current;

  useEffect(() => {
    if (routeParams?.data) {
      try {
        // Parse data if it's a JSON string, otherwise use it directly
        const parsedData = typeof routeParams.data === 'string' 
          ? JSON.parse(routeParams.data) 
          : routeParams.data;
        setData(parsedData);
        setOffset(parsedData?.length);
      } catch (error) {
        console.error('Error parsing route data:', error);
      }
    }
  }, [routeParams?.data]);

  const removeDuplicates = (data: any) => {
    const uniqueDataMap = new Map();
    data?.forEach((item: any) => {
      if (!uniqueDataMap.has(item._id)) {
        uniqueDataMap.set(item._id, item);
      }
    });
    return Array.from(uniqueDataMap.values());
  };

  const getItemLayout = useCallback(
    (data: any, index: number) => ({
      length: screenHeight,
      offset: screenHeight * index,
      index,
    }),
    []
  );

  const fetchFeed = useCallback(
    debounce(async (offset: number) => {
      if (loading || !hasMore) return;
      setLoading(true);
      try {
        // const newData = await dispatch(fetchFeedReel(offset, 8));
        // setOffset(offset + 8);
        // if (newData?.length < 8) {
        //   setHasMore(false);
        // }
        // setData(removeDuplicates([...data, ...newData]));
      } finally {
        setLoading(false);
      }
    }, 200),
    [loading, hasMore, data]
  );
  const renderVideoList = useCallback(
    ({ item, index }: { item: any; index: number }) => {
      return (
        <Dynos
          key={index}
          isVisible={index === currentVisibleIndex}
          item={item}
          preload={Math.abs(currentVisibleIndex + 5) >= index}
        />
      );
    },
    [currentVisibleIndex]
  );

  const keyExtractor = useCallback((item: any) => item?.id.toString(), []);

  const memoizedValue = useMemo(
    () => renderVideoList,
    [currentVisibleIndex, data]
  );
  return (
    <CustomView>
      <FlatList
        data={data || []}
        keyExtractor={keyExtractor}
        renderItem={memoizedValue}
        windowSize={2}
        onEndReached={async () => {
          console.log("fetching");
          await fetchFeed(offset);
        }}
        pagingEnabled
        viewabilityConfig={viewabilityConfig}
        disableIntervalMomentum={true}
        removeClippedSubviews
        maxToRenderPerBatch={2}
        getItemLayout={getItemLayout}
        onViewableItemsChanged={onViewableItemsChanged}
        initialNumToRender={1}
        onEndReachedThreshold={0.1}
        // ListFooterComponent={() =>
        //   loading ? (
        //     <View style={styles.footer}>
        //       <ActivityIndicator size="small" color={Colors.white} />
        //     </View>
        //   ) : null
        // }
        decelerationRate={"normal"}
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
      />
      {/* <Image source={Loader} style={styles.thumbnail} />  backup if the video don't show up */}

      {router.canGoBack() && (
        <View style={styles.backButton}>
          <TouchableOpacity 
            style={styles.backButtonTouchable}
            onPress={() => router.back()}
            activeOpacity={0.8}
          >
            <Ionicons name="arrow-back" size={24} color="white" />
          </TouchableOpacity>
        </View>
      )}

      {/* Logo in top right corner */}
      {/* <View style={styles.logoContainer}>
        <Image
          source={require("../../../assets/main/kdyno.png")}
          style={styles.logo}
          resizeMode="contain"
        />
      </View> */}
    </CustomView>
  );
};

const styles = StyleSheet.create({
  backButton: {
    position: "absolute",
    top: Platform.OS === "ios" ? 65 : 45,
    left: 20,
    zIndex: 99,
  },
  logoContainer: {
    position: "absolute",
    top: Platform.OS === "ios" ? 65 : 45,
    right: 20,
    zIndex: 99,
    backgroundColor: 'rgba(255,255,255,0.8)',
    borderRadius: 4,
    padding: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  logo: {
    width: 32,
    height: 32,
  },
  backButtonTouchable: {
    backgroundColor: 'rgba(0,0,0,0.2)',
    borderRadius: 25,
    padding: 6,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  footer: {
    height: 80,
    alignItems: "center",
    justifyContent: "center",
  },
  thumbnail: {
    position: "absolute",
    zIndex: -2,
    aspectRatio: 9 / 16,
    height: screenHeight,
    width: "100%",
    alignSelf: "center",
    right: 0,
    left: 0,
    resizeMode: "stretch",
    top: 0,
    bottom: 0,
  },
});

export default Dynoshorts;
