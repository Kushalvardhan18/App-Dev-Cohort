import { router,useFocusEffect } from "expo-router";
import { Text, View, StyleSheet, FlatList, Pressable, ScrollView } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useCallback, useState } from "react";

type Todo = {
  id: number;
  title: string;
  description: string;
  date: string;
};

export default function Index() {
    const [notes, setNotes] = useState<Todo[]>([]);

    const loadNotes = async () => {
    const data = await AsyncStorage.getItem("todos");
    const parsed = data ? JSON.parse(data) : [];
    setNotes(parsed);
  };
    useFocusEffect(
    useCallback(() => {
      loadNotes();
    }, [])
  )
  return (
   <View style={styles.Notes}>
  <Text style={styles.header}>Notes</Text>

  <Pressable
    style={styles.createButton}
    onPress={() => router.push("/CreateNote")}
  >
    <Text style={styles.createButtonText}>Create Note</Text>
  </Pressable>

  <ScrollView showsVerticalScrollIndicator={false}>
    {notes.map((note) => (
      <View key={note.id} style={styles.noteCard}>
        <Text style={styles.noteTitle}>{note.title}</Text>
        <Text style={styles.noteDesc}>{note.description}</Text>
        <Text style={styles.noteDate}>{note.date}</Text>
      </View>
    ))}
  </ScrollView>
</View>
  );
}

const styles = StyleSheet.create({
  Notes: {
    flex: 1,
    backgroundColor: "#f5f6fa",
    paddingTop: 50,
    paddingHorizontal: 16,
  },

  header: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 15,
    color: "#2f3640",
  },

  createButton: {
    backgroundColor: "#4b7bec",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    alignSelf: "flex-start",
    marginBottom: 15,
  },

  createButtonText: {
    color: "white",
    fontWeight: "600",
    fontSize: 16,
  },

  noteCard: {
    backgroundColor: "#ffffff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },

  noteTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#2f3640",
    marginBottom: 4,
  },

  noteDesc: {
    fontSize: 14,
    color: "#57606f",
    marginBottom: 6,
  },

  noteDate: {
    fontSize: 12,
    color: "#a4b0be",
    textAlign: "right",
  },
});
