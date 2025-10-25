import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { useSQLiteContext } from "expo-sqlite";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

export default function AddTask() {
  const [title, setTitle] = useState("");
  const db = useSQLiteContext();
  const router = useRouter();

  const handleAddTask = async () => {
    if (!title.trim()) return;
    await db.runAsync("INSERT INTO tasks (title, is_done) VALUES (?, ?)", [title, 0]);
    router.push("/home"); 
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>ADD YOUR JOB</Text>

      <TextInput
        placeholder="Input your job"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleAddTask}
        disabled={!title.trim()}
      >
        <Text style={styles.buttonText}>FINISH →</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
    backgroundColor: "#FFFFFF",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 30,
  },
  input: {
    width: "100%",
    padding: 15,
    borderWidth: 1,
    borderRadius: 10,
    marginBottom: 20,
    fontSize: 16,
  },
  button: {
    backgroundColor: "#00C4CC",
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 10,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
