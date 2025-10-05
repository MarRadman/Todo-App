import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";

import {
  Button,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

type todoListTypes = {
  id: string;
  text: string;
  done: boolean;
};

export default function App() {
  const [task, setTask] = useState<string>("");
  const [todos, setTodos] = useState<todoListTypes[]>([]);

  // Ladda todos vid start
  useEffect(() => {
    loadTodos();
  }, []);

  // Spara todos varje gång listan ändras
  useEffect(() => {
    saveTodos(todos as any); // Fix this any!
  }, [todos]);

  const addTodo = () => {
    if (task.trim().length === 0) return;
    const newTodo = { id: Date.now().toString(), text: task, done: false };
    setTodos([...todos, newTodo]);
    setTask("");
  };

  const toggleTodo = (id: string) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    );
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const saveTodos = async (todosToSave: string) => {
    try {
      await AsyncStorage.setItem("todos", JSON.stringify(todosToSave));
    } catch (e) {
      console.error("Failed to save todos", e);
    }
  };

  const loadTodos = async () => {
    try {
      const stored = await AsyncStorage.getItem("todos");
      if (stored) {
        setTodos(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Failed to load todos", e);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>TODO List</Text>
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="New task..."
          value={task}
          onChangeText={setTask}
        />
        <Button title="Add" onPress={addTodo} />
      </View>
      <FlatList
        data={todos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.todoRow}>
            <TouchableOpacity
              onPress={() => toggleTodo(item.id)}
              style={styles.iconBtn}>
              <Ionicons
                name={item.done ? "checkmark-circle" : "ellipse-outline"}
                size={28}
                color={item.done ? "green" : "gray"}
              />
            </TouchableOpacity>

            <Text
              style={[
                styles.todoText,
                item.done && {
                  textDecorationLine: "line-through",
                  color: "gray",
                },
              ]}>
              {item.text}
            </Text>

            <TouchableOpacity
              onPress={() => deleteTodo(item.id)}
              style={styles.iconBtn}>
              <Ionicons name="trash" size={28} color="red" />
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, marginTop: 40, color: "white" },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    color: "white",
  },
  inputRow: { flexDirection: "row", marginBottom: 20, color: "white" },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 8,
    marginRight: 10,
    borderRadius: 5,
    color: "white",
  },
  todoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 10,
    borderBottomWidth: 1,
    borderColor: "#eee",
    color: "white",
  },
  todoText: { fontSize: 18, color: "white" },
  iconBtn: { padding: 10 },
});
