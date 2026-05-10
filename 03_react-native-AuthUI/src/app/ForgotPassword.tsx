import { Text, View, Image, TouchableOpacity } from "react-native";
import React from "react";

const ForgotPassword = () => {
  return (
    <View
      style={{
        flex: 1,
        padding: 20,
        backgroundColor: "#fff",
      }}
    >
      <Text
        style={{
          fontSize: 40,
          fontWeight: "800",
          marginBottom: 8,
          color: "#111",
        }}
      >
        Forgot Password
      </Text>

      <Text
        style={{
          fontSize: 16,
          color: "#666",
          marginBottom: 20,
        }}
      >
        Select which method you'd like to use to reset.
      </Text>

   
      <TouchableOpacity
        style={{
          flexDirection: "row",
          alignItems: "center",
          padding: 30,
          borderRadius: 12,
          backgroundColor: "#ffffff",
          marginBottom: 12,
          elevation:2
        }}
      >
        <Image
          source={require("@/assets/mail.png")}
          style={{
            width: 40,
            height: 40,
            marginRight: 12,
            resizeMode: "contain",
          }}
        />
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 16, fontWeight: "600", color: "#222" }}>
            Email Address
          </Text>
          <Text style={{ fontSize: 13, color: "#777", marginTop: 2 }}>
            Send reset link securely via email
          </Text>
        </View>
      </TouchableOpacity>

  
      <TouchableOpacity
        style={{
          flexDirection: "row",
          alignItems: "center",
          padding: 30,
          borderRadius: 12,
          backgroundColor: "#ffffff",
          marginBottom: 12,
          elevation:2
        }}
      >
        <Image
          source={require("@/assets/click.png")}
          style={{
            width: 40,
            height: 40,
            marginRight: 12,
            resizeMode: "contain",
            backgroundColor:"#f5f5f5",
          }}
        />
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 16, fontWeight: "600", color: "#222" }}>
            Two-Factor Authentication
          </Text>
          <Text style={{ fontSize: 13, color: "#777", marginTop: 2 }}>
            Verify using your 2FA method
          </Text>
        </View>
      </TouchableOpacity>

    
      <TouchableOpacity
        style={{
          flexDirection: "row",
          alignItems: "center",
          padding: 30,
          borderRadius: 12,
          backgroundColor: "#ffffff",
          elevation:2
        }}
      >
        <Image
          source={require("@/assets/lock.png")}
          style={{
            width: 40,
            height: 40,
            marginRight: 12,
            resizeMode: "contain",
          }}
        />
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 16, fontWeight: "600", color: "#222" }}>
            Google Authenticator
          </Text>
          <Text style={{ fontSize: 13, color: "#777", marginTop: 2 }}>
            Use authenticator app for verification
          </Text>
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default ForgotPassword;