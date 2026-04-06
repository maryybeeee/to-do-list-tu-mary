import React, { useState } from "react";
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, Alert, Switch
} from "react-native";
import { createTask, updateTask } from "../api/taskService";

export default function TaskFormScreen({ route, navigation }) {
  const existing = route.params?.task;
  const [title, setTitle] = useState(existing?.title || "");
  const [description, setDescription] = useState(existing?.description || "");
  const [completed, setCompleted] = useState(existing?.completed || false);
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (!title.trim()) {
      Alert.alert("Error", "El título es obligatorio");
      return;
    }
    setLoading(true);
    try {
      if (existing) {
        await updateTask(existing.id, { title, description, completed });
      } else {
        await createTask({ title, description, completed });
      }
      navigation.goBack();
    } catch (e) {
      Alert.alert("Error", "No se pudo guardar la tarea");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Título *</Text>
      <TextInput
        style={styles.input}
        value={title}
        onChangeText={setTitle}
        placeholder="Ej: Estudiar para el examen"
      />

      <Text style={styles.label}>Descripción</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        value={description}
        onChangeText={setDescription}
        placeholder="Descripción opcional..."
        multiline
        numberOfLines={4}
      />

      <View style={styles.switchRow}>
        <Text style={styles.label}>Completada</Text>
        <Switch
          value={completed}
          onValueChange={setCompleted}
          trackColor={{ true: "#6C63FF" }}
        />
      </View>

      <TouchableOpacity
        style={[styles.btn, loading && styles.btnDisabled]}
        onPress={handleSave}
        disabled={loading}
      >
        <Text style={styles.btnText}>
          {loading ? "Guardando..." : existing ? "Actualizar tarea" : "Crear tarea"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F4F4F8", padding: 20 },
  label: { fontSize: 14, fontWeight: "600", color: "#555", marginBottom: 6 },
  input: {
    backgroundColor: "#fff", borderRadius: 10, padding: 14,
    fontSize: 15, marginBottom: 16,
    borderWidth: 1, borderColor: "#E0E0E0",
  },
  textArea: { height: 100, textAlignVertical: "top" },
  switchRow: {
    flexDirection: "row", justifyContent: "space-between",
    alignItems: "center", marginBottom: 24,
  },
  btn: {
    backgroundColor: "#6C63FF", padding: 16,
    borderRadius: 14, alignItems: "center",
  },
  btnDisabled: { opacity: 0.6 },
  btnText: { color: "#fff", fontWeight: "700", fontSize: 16 },
});