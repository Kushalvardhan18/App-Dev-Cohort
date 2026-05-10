import { useState } from "react";
import { View, Text, Image, TextInput, Pressable } from "react-native";
export default function ReactCompoents() {
  const [name, setName] = useState("");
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

      <TextInput
        placeholder="Enter your name"
        value={name}
        onChangeText={setName}
        placeholderTextColor={"red"}
        style={{
          borderWidth: 2,
          borderColor: "blue",
          marginTop: 10,
          fontSize: 24,
        }}
      />
      <Pressable
      // onLongPress={}
      // onPressIn={}
      // onPressOut={}
        onPress={() => alert("Button pressed")}
        style={({ pressed }) => ({
          backgroundColor: pressed ? "#4a42d4" : "#Cc63ff",
        })}
        hitSlop={{
          top:50,
          bottom:50
        }}
      >
        
        {({pressed})=>(pressed ?<Text>pressing...</Text>:<Text>press</Text>)}
        
      </Pressable>
    </View>
  );
}
