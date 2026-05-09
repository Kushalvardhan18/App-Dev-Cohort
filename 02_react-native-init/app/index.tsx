import { View, Text, Image } from "react-native";
export default function HomeScreen() {
  return (
    <View>
      <Text numberOfLines={8}>
        {" "}
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae atque
        neque, corporis totam cumque placeat blanditiis nesciunt rerum ex error.
      </Text>

      {/* Remote Image from internet */}
      <Image
        source={{
          uri: "https://avatars.githubusercontent.com/u/77284214?s=96&v=4",
        }}
        width={200}
        height={200}
      />
      {/* height and width is must for image form internet*/}

      {/* Remote Image from locally */}
      <Image
        source={require("@/assets/images/icon.png")}
        style={{
          height: 100,
          width: 100,
        }}
        blurRadius={10}
      />

      <Image/>
    </View>
  );
}
