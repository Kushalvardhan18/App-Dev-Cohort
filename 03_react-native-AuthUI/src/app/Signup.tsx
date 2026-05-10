import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Image,
  TextInput,
  Pressable,
} from "react-native";
import React, { useState } from "react";
import { router } from "expo-router";

const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSignup = () => {
    if (!email || !password || !confirmPassword) {
      alert("All fields are required");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    alert("Sign up successfully");
    router.push("/");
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
        <Text style={{ fontSize: 32, fontWeight: "900" }}>Sign Up</Text>
        <Text style={{ marginTop: 5, color: "gray" }}>
          Sign up in 1 minute for free!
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

   
      <Text style={{ marginBottom: 5, fontWeight: "800" }}>Password</Text>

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

     
      <Text style={{ marginBottom: 5, fontWeight: "800" }}>
        Password Confirmation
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
          secureTextEntry={!showConfirmPassword}
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          style={{ flex: 1, fontSize: 15 }}
        />

        <Pressable
          onPress={() => setShowConfirmPassword(!showConfirmPassword)}
        >
          <Image
            source={
              showConfirmPassword
                ? require("@/assets/eye.png")
                : require("@/assets/eyeclose.png")
            }
            style={{ width: 20, height: 20 }}
          />
        </Pressable>
      </View>

    
      <Pressable
        onPress={handleSignup}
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
          Sign Up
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
          marginBottom: 15,
        }}
      >
        <Text style={{ marginRight: 10, fontSize: 15 }}>
          Already have an account?
        </Text>
        <Pressable onPress={() => router.push("/")}>
          <Text style={{ color: "#8fce00", fontWeight: "700" }}>
            Sign In
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
};

export default Signup;

const styles = StyleSheet.create({});