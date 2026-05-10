import { useState } from "react";
import { router } from "expo-router";

import {
  Text,
  TextInput,
  View,
  Image,
  Pressable,
  ScrollView,
} from "react-native";

export default function Index() {
  const [showPassword, setShowPassword] = useState(false);

 
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

 
  const handleSignIn = () => {
    if (email === "" || password === "") {
      alert("Please fill all fields");
      return;
    }

    if (!email.includes("@")) {
      alert("Enter a valid email");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    alert("Sign In successfully");
    
  };

  return (
    <ScrollView
      style={{ flex: 1 }}
      contentContainerStyle={{ paddingTop: 20, paddingHorizontal: 20 }}
    >
      <View style={{ alignItems: "center", marginBottom: 30 }}>
        <Image
          source={require("@/assets/logo.png")}
          style={{ width: 70, height: 70 }}
        />

        <Text style={{ fontSize: 32, fontWeight: "900" }}>
          Sign In
        </Text>

        <Text style={{ marginTop: 5, color: "gray" }}>
          Let's Experience the joy of telecare AI.
        </Text>
      </View>

      
      <Text style={{ marginBottom: 5, fontWeight: "800" }}>
        Email Address
      </Text>

      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          borderWidth: 0.2,
          borderRadius: 15,
          paddingVertical: 5,
          paddingHorizontal: 10,
          width: "100%",
          marginBottom: 15,
        }}
      >
        <Image
          source={require("@/assets/mail.png")}
          style={{ width: 20, height: 20, marginRight: 10 }}
        />

        <TextInput
          placeholder="Enter your email address"
          value={email}
          onChangeText={setEmail}
          style={{ flex: 1, fontSize: 15 }}
        />
      </View>

    
      <Text style={{ marginBottom: 5, fontWeight: "800" }}>
        Password
      </Text>

      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          borderWidth: 0.2,
          borderRadius: 15,
          paddingVertical: 5,
          paddingHorizontal: 10,
          width: "100%",
          marginBottom: 15,
        }}
      >
        <Image
          source={require("@/assets/lock.png")}
          style={{ width: 20, height: 20, marginRight: 10 }}
        />

        <TextInput
          placeholder="Enter your password"
          secureTextEntry={!showPassword}
          value={password}
          onChangeText={setPassword}
          style={{ flex: 1, fontSize: 15 }}
        />

        <Pressable onPress={() => setShowPassword(!showPassword)}>
          <Image
            source={
              showPassword
                ? require("@/assets/eye.png")
                : require("@/assets/eyeclose.png")
            }
            style={{ width: 20, height: 20 }}
          />
        </Pressable>
      </View>

  
      <Pressable
        onPress={handleSignIn}
        style={{
          flexDirection: "row",
          alignItems: "center",
          width: "100%",
          backgroundColor: "#8fce00",
          borderRadius: 18,
          paddingVertical: 15,
          paddingHorizontal: 15,
          justifyContent: "center",
          marginBottom: 20,
        }}
      >
        <Text
          style={{
            marginRight: 10,
            color: "white",
            fontSize: 18,
            fontWeight: "800",
          }}
        >
          Sign In
        </Text>

        <Image
          source={require("@/assets/arrow.png")}
          style={{ width: 30, height: 30 }}
        />
      </Pressable>

   
      <View
        style={{
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center",
          padding: 10,
          gap: 10,
        }}
      >
        <Pressable
          style={{
            borderWidth: 1,
            borderColor: "#ccc",
            padding: 15,
            borderRadius: 18,
          }}
        >
          <Image
            source={require("@/assets/fb.png")}
            style={{ width: 20, height: 20 }}
          />
        </Pressable>

        <Pressable
          style={{
            borderWidth: 1,
            borderColor: "#ccc",
            padding: 15,
            borderRadius: 18,
          }}
        >
          <Image
            source={require("@/assets/google.png")}
            style={{ width: 20, height: 20 }}
          />
        </Pressable>

        <Pressable
          style={{
            borderWidth: 1,
            borderColor: "#ccc",
            padding: 15,
            borderRadius: 18,
          }}
        >
          <Image
            source={require("@/assets/insta.png")}
            style={{ width: 20, height: 20 }}
          />
        </Pressable>
      </View>

      <View
        style={{
          flexDirection: "row",
          justifyContent: "center",
          marginBottom: 15,
        }}
      >
        <Text style={{ marginRight: 10, fontSize: 15 }}>
          Don't have an account?
        </Text>

        <Pressable onPress={() => router.push("/Signup")}>
          <Text style={{ color: "#8fce00", fontWeight: "700" }}>
            Sign Up
          </Text>
        </Pressable>
      </View>

      <View style={{ alignSelf: "center" }}>
        <Pressable onPress={() => router.push("/ForgotPassword")}>
          <Text style={{ color: "#8fce00", fontWeight: "700" }}>
            Forgot Your Password?
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}