import {
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import React, { useState } from "react";
import DateTimePicker from "@react-native-community/datetimepicker";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { useRouter } from "expo-router";

type Todo = {
  id: number;
  title: string;
  description: string;
  date: string;
};
const CreateNote = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [date, setDate] = useState(new Date());
  const [datePicker, setDatePicker] = useState(false);

const router = useRouter();
  const handleCreate = async () => {
    if (!title.trim() || !description.trim()) {
  Alert.alert("Error", "Title and description are required");
  return;
}
    try {
      const existing = await AsyncStorage.getItem("todos")
    const todos:Todo[] = existing ? JSON.parse(existing) : [];

    const newTodo: Todo = {
      id: Date.now(),
      title,
      description,
      date:date.toLocaleDateString("en-GB"),
    };

    const updated =[...todos,newTodo]
    await AsyncStorage.setItem("todos",JSON.stringify(updated))
    router.back()
    }  catch (error) {
    console.log("Error saving todo:", error);
  }
    
  };
  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.container}>
            <Text style={styles.heading}>Create Note</Text>

            <View style={styles.form}>
              {/* Title */}
              <View style={styles.inputContainer}>
                <Text style={styles.label}>Title</Text>
                <TextInput
                  value={title}
                  onChangeText={setTitle}
                  placeholder="Enter Task Title"
                  placeholderTextColor="#888"
                  style={styles.input}
                />
              </View>

              {/* Description */}
              <View style={styles.inputContainer}>
                <Text style={styles.label}>Description</Text>
                <TextInput
                  value={description}
                  onChangeText={setDescription}
                  placeholder="Enter Task Description"
                  placeholderTextColor="#888"
                  multiline
                  numberOfLines={4}
                  style={[styles.input, styles.textArea]}
                />
              </View>

              {/* Deadline date */}
              <View style={styles.inputContainer}>
                <Text style={styles.label}>Deadline Date</Text>

                <Pressable
                  style={styles.dateButton}
                  onPress={() => setDatePicker(true)}
                >
                  <Text style={styles.dateText}>{date.toDateString()}</Text>
                </Pressable>
              </View>

              {datePicker && (
                <DateTimePicker
                  value={date}
                  mode="date"
                  display="default"
                  minimumDate={new Date()}
                  onChange={(event, selectedDate) => {
                    setDatePicker(false);

                    if (selectedDate) {
                      setDate(selectedDate);
                    }
                  }}
                />
              )}

              {/* Save Button */}
              <Pressable style={styles.button} onPress={handleCreate}>
                <Text style={styles.buttonText}>Save Note</Text>
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

export default CreateNote;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f7fb",
    padding: 20,
  },

  heading: {
    fontSize: 28,
    fontWeight: "700",
    color: "#222",
    marginBottom: 25,
  },

  form: {
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 14,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },

  inputContainer: {
    marginBottom: 18,
  },

  label: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
    color: "#333",
  },

  input: {
    borderWidth: 1,
    borderColor: "#dcdcdc",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    backgroundColor: "#fafafa",
    color: "#000",
  },

  textArea: {
    height: 100,
    textAlignVertical: "top",
  },

  dateButton: {
    borderWidth: 1,
    borderColor: "#dcdcdc",
    borderRadius: 10,
    padding: 14,
    backgroundColor: "#fafafa",
  },

  dateText: {
    fontSize: 15,
    color: "#333",
  },

  button: {
    backgroundColor: "#4f46e5",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});
