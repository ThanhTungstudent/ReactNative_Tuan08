import { AntDesign, Ionicons, MaterialIcons } from "@expo/vector-icons";
import { router, useFocusEffect } from "expo-router";
import { useSQLiteContext } from "expo-sqlite";
import { useCallback, useState } from "react";
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Home() {
  const db = useSQLiteContext();
  const [tasks, setTasks] = useState<any[]>([]);

  useFocusEffect(
    useCallback(() => {
      async function fetchTasks() {
        const result = await db.getAllAsync("SELECT * FROM tasks");
        setTasks(result);
      }
      fetchTasks();
    }, [])
  );

  const toggleTaskStatus = async (id: number, currentStatus: number) => {
    const newStatus = currentStatus ? 0 : 1;
    await db.runAsync("UPDATE tasks SET is_done = ? WHERE id = ?", [
      newStatus,
      id,
    ]);
    const updatedTasks = await db.getAllAsync("SELECT * FROM tasks");
    setTasks(updatedTasks);
  };

  const renderTask = ({ item }: any) => (
    <View style={styles.taskItem}>
      <TouchableOpacity onPress={() => toggleTaskStatus(item.id, item.is_done)}>
        <Ionicons
          name={item.is_done ? "checkbox" : "square-outline"}
          size={20}
          color={item.is_done ? "green" : "gray"}
        />
      </TouchableOpacity>
      <Text style={[styles.taskText, item.is_done && styles.taskDone]}>
        {item.title}
      </Text>
      <TouchableOpacity>
        <MaterialIcons name="edit" size={20} color="#F56A79" />
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="arrow-back" size={24} color="black" />
        <View style={styles.userInfo}>
          <Image source={{}} style={styles.avatar} />
          <View>
            <Text style={styles.userName}>Hi Twinkle</Text>
            <Text style={styles.userSubText}>Have a great day ahead</Text>
          </View>
        </View>
      </View>

      <View style={styles.searchWrapper}>
        <TextInput placeholder="Search" style={styles.searchInput} />
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderTask}
      />

      <TouchableOpacity
        onPress={() => router.push("/add-task")}
        style={styles.addButton}
      >
        <AntDesign name="plus" size={32} color="white" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#FFFFFF",
  },
  header: {
    marginBottom: 20,
  },
  userInfo: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 10,
  },
  userName: {
    fontSize: 18,
    fontWeight: "bold",
  },
  userSubText: {
    fontSize: 14,
    color: "gray",
  },
  searchWrapper: {
    borderWidth: 1,
    borderColor: "#CCCCCC",
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginBottom: 15,
  },
  searchInput: {
    fontSize: 16,
  },
  taskItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F3F3F3",
    padding: 15,
    borderRadius: 15,
    marginBottom: 10,
    justifyContent: "space-between",
  },
  taskText: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    color: "#333333",
  },
  addButton: {
    position: "absolute",
    bottom: 30,
    alignSelf: "center",
    width: 60,
    height: 60,
    backgroundColor: "#00C4CC",
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
  },
  taskDone: {
    textDecorationLine: "line-through",
    color: "gray",
  },
});
