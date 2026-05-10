import { StyleSheet, Text, View, ScrollView, Button, Switch } from "react-native";
import React, { useState } from "react";

const HomeScreen = () => {
  const items = Array.from({ length: 10 }, (_, i) => `Item ${i + 1}`);

  const [isDarkMode,setIsDarkMode] =useState(false)
  return (
    <ScrollView
      style={{ flex: 1}}
      contentContainerStyle={{
        padding: 16,
        alignItems: "center",
      }}
    >
      {items.map((item) => (
        <View
          key={item}
          style={{
            backgroundColor: "white",
            padding:16,
            borderRadius:10,
            marginBottom:10,
            shadowColor:"#000",
            shadowOpacity:0.05,
            shadowRadius:4,
            elevation:2,
          }}
        >
         <Text  style={{fontSize:16}}>{item}</Text> 
        </View>
      ))}

      <Button title="Hello i am Button" color={"green"} onPress={()=>alert("Hello World")}/>


        <Switch 
        value={isDarkMode}
        onValueChange={setIsDarkMode}
        trackColor={
          {false:"#ddd",true:"#6c63ff"}
        }
        thumbColor={"blue"}
        />
    </ScrollView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({});
