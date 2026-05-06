import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Modal,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Task } from "../types";
import { useCreateTask, useUpdateTask } from "../lib/queries";

interface CreateTaskModalProps {
  visible: boolean;
  onClose: () => void;
  editTask?: Task | null;
}

export default function CreateTaskModal({ visible, onClose, editTask }: CreateTaskModalProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const createTask = useCreateTask();
  const updateTask = useUpdateTask();

  useEffect(() => {
    if (editTask) {
      setTitle(editTask.title);
      setDescription(editTask.description || "");
    } else {
      setTitle("");
      setDescription("");
    }
  }, [editTask, visible]);

  const handleSubmit = async () => {
    if (!title.trim()) return;

    try {
      if (editTask) {
        await updateTask.mutateAsync({
          id: editTask._id,
          input: { title: title.trim(), description: description.trim() || undefined },
        });
      } else {
        await createTask.mutateAsync({
          title: title.trim(),
          description: description.trim() || undefined,
        });
      }
      setTitle("");
      setDescription("");
      onClose();
    } catch {
      // Error handled by TanStack Query
    }
  };

  const isLoading = createTask.isPending || updateTask.isPending;

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.overlay}
      >
        <View style={styles.container}>
          <Text style={styles.heading}>{editTask ? "Edit Task" : "New Task"}</Text>

          <TextInput
            style={styles.input}
            placeholder="Task title"
            placeholderTextColor="#9CA3AF"
            value={title}
            onChangeText={setTitle}
            autoFocus
          />

          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Description (optional)"
            placeholderTextColor="#9CA3AF"
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={3}
          />

          {(createTask.isError || updateTask.isError) && (
            <Text style={styles.error}>Something went wrong. Please try again.</Text>
          )}

          <View style={styles.buttons}>
            <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.submitButton, (!title.trim() || isLoading) && styles.disabled]}
              onPress={handleSubmit}
              disabled={!title.trim() || isLoading}
            >
              <Text style={styles.submitText}>
                {isLoading ? "Saving..." : editTask ? "Update" : "Create"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  container: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 40,
  },
  heading: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    color: "#1F2937",
    marginBottom: 14,
    backgroundColor: "#F9FAFB",
  },
  textArea: {
    minHeight: 80,
    textAlignVertical: "top",
  },
  error: {
    color: "#EF4444",
    fontSize: 13,
    marginBottom: 12,
  },
  buttons: {
    flexDirection: "row",
    gap: 12,
    marginTop: 6,
  },
  cancelButton: {
    flex: 1,
    padding: 14,
    borderRadius: 10,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
  },
  cancelText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#6B7280",
  },
  submitButton: {
    flex: 1,
    padding: 14,
    borderRadius: 10,
    backgroundColor: "#4F46E5",
    alignItems: "center",
  },
  submitText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },
  disabled: {
    opacity: 0.5,
  },
});
