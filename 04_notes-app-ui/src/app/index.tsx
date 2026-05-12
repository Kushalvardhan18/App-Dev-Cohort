import { router, useFocusEffect } from "expo-router";
import {
  Text,
  View,
  StyleSheet,
  Pressable,
  ScrollView,
} from "react-native";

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
  );

  async function deleteTask(id: number) {
    const filteredTaskById = notes.filter(
      (item) => item.id !== id
    );

    setNotes(filteredTaskById);

    await AsyncStorage.setItem(
      "todos",
      JSON.stringify(filteredTaskById)
    );
  }

  return (
    <View style={styles.notesContainer}>
      <Text style={styles.header}>Notes</Text>

      <Pressable
        style={styles.createButton}
        onPress={() => router.push("/CreateNote")}
      >
        <Text style={styles.createButtonText}>
          Create Note
        </Text>
      </Pressable>

      {notes.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>
            No Tasks Pending
          </Text>
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
        >
          {notes.map((note) => (
            <View
              key={note.id}
              style={styles.noteCard}
            >
              <View style={styles.noteContent}>
                <Text style={styles.noteTitle}>
                  {note.title}
                </Text>

                <Text style={styles.noteDesc}>
                  {note.description}
                </Text>

                <Text style={styles.noteDate}>
                  {note.date}
                </Text>
              </View>

              <Pressable
                onPress={() => deleteTask(note.id)}
                style={styles.deleteButton}
              >
                <Text style={styles.deleteText}>
                  ✕
                </Text>
              </Pressable>
            </View>
          ))}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  notesContainer: {
    flex: 1,
    backgroundColor: "#f5f6fa",
    paddingTop: 50,
    paddingHorizontal: 16,
  },

  header: {
    fontSize: 30,
    fontWeight: "700",
    color: "#2f3640",
    marginBottom: 20,
  },

  createButton: {
    backgroundColor: "#4b7bec",
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 12,
    alignSelf: "flex-start",
    marginBottom: 20,
    elevation: 3,
  },

  createButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },

  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 40,
  },

  emptyText: {
    fontSize: 16,
    color: "#7f8c8d",
    fontWeight: "500",
  },

  noteCard: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 14,
    marginBottom: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",

    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },

  noteContent: {
    flex: 1,
    paddingRight: 10,
  },

  noteTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#2f3640",
    marginBottom: 6,
  },

  noteDesc: {
    fontSize: 14,
    color: "#57606f",
    lineHeight: 20,
    marginBottom: 8,
  },

  noteDate: {
    fontSize: 12,
    color: "#e84118",
    fontWeight: "700",
  },

  deleteButton: {
    paddingHorizontal: 6,
    paddingVertical: 2,
  },

  deleteText: {
    color: "#ff3b30",
    fontSize: 20,
    fontWeight: "bold",
  },
});