import React from "react";
import { TextInput, StyleSheet } from "react-native";

export default function Input({ ...props }) {
  return <TextInput style={styles.input} {...props} />;
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 8,
    borderRadius: 6,
    backgroundColor: "#fff",
  },
});
