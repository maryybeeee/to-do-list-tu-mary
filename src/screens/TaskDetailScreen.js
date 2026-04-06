import React, { useEffect, useState } from "react";
import {
  View, Text, StyleSheet, ActivityIndicator, TouchableOpacity
} from "react-native";
import { getTask } from "../api/taskService";

export default function TaskDetailScreen({ route, navigation }) {
  const { taskId } = route.params;
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTask = async () => {
      try {
        const res = await getTask(taskId);
        setTask(res.data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchTask();
  }, []);

  if (loading) return (
    <View style={styles.center}>
      <ActivityIndicator size="large" color="#6C63FF" />
    </View>
  );

  if (!task) return (
    <View style={styles.center}>
      <Text>No se encontró la tarea.</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.label}>Título</Text>
        <Text style={styles.value}>{task.title}</Text>

        <Text style={styles.label}>Descripción</Text>
        <Text style={styles.value}>{task.description || "Sin descripción"}</Text>

        <Text style={styles.label}>Estado</Text>
        <Text style={[styles.badge, task.completed ? styles.done : styles.pending]}>
          {task.completed ? "✅ Completada" : "⏳ Pendiente"}
        </Text>

        <Text style={styles.label}>Creada el</Text>
        <Text style={styles.value}>
          {new Date(task.created_at).toLocaleDateString()}
        </Text>
      </View>

      <TouchableOpacity
        style={styles.btn}
        onPress={() => navigation.navigate("TaskForm", { task })}
      >
        <Text style={styles.btnText}>✏️ Editar tarea</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F4F4F8", padding: 20 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  card: {
    backgroundColor: "#fff", borderRadius: 16, padding: 20,
    marginBottom: 20,
    shadowColor: "#000", shadowOpacity: 0.05, shadowRadius: 4, elevation: 2,
  },
  label: { fontSize: 12, fontWeight: "700", color: "#999", marginTop: 14, textTransform: "uppercase" },
  value: { fontSize: 16, color: "#333", marginTop: 4 },
  badge: { marginTop: 6, fontSize: 15, fontWeight: "600" },
  done: { color: "#4CAF50" },
  pending: { color: "#FF9800" },
  btn: {
    backgroundColor: "#6C63FF", padding: 16,
    borderRadius: 14, alignItems: "center",
  },
  btnText: { color: "#fff", fontWeight: "700", fontSize: 16 },
});