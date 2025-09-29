import React, { useState, useEffect } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Book } from "./types/Book";
import Input from "./components/Input";
import Button from "./components/Button";

export default function App() {
  const [books, setBooks] = useState<Book[]>([]);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");

  // Carrega os livros salvos no AsyncStorage ao abrir o app
  useEffect(() => {
    loadBooks();
  }, []);

  async function loadBooks() {
    const stored = await AsyncStorage.getItem("books");
    if (stored) setBooks(JSON.parse(stored));
  }

  async function saveBooks(updated: Book[]) {
    setBooks(updated);
    await AsyncStorage.setItem("books", JSON.stringify(updated));
  }

  function addBook() {
    if (!title.trim() || !author.trim()) return;
    const newBook: Book = {
      id: Date.now().toString(),
      title,
      author,
      read: false,
    };
    saveBooks([...books, newBook]);
    setTitle("");
    setAuthor("");
  }

  function toggleRead(id: string) {
    const updated = books.map(b => 
      b.id === id ? { ...b, read: !b.read } : b
    );
    saveBooks(updated);
  }

  function removeBook(id: string) {
    const updated = books.filter(b => b.id !== id);
    saveBooks(updated);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>📚 Minha Biblioteca</Text>

      {/* Inputs */}
      <Input placeholder="Título" value={title} onChangeText={setTitle} />
      <Input placeholder="Autor" value={author} onChangeText={setAuthor} />
      <Button label="Adicionar Livro" onPress={addBook} />

      {/* Lista de livros */}
      <FlatList
        data={books}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.bookItem}>
            <Text style={[styles.bookText, item.read && styles.read]}>
              {item.title} - {item.author}
            </Text>
            <View style={styles.actions}>
              <TouchableOpacity onPress={() => toggleRead(item.id)}>
                <Text style={styles.actionBtn}>
                  {item.read ? "📖 Lido" : "Marcar Lido"}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => removeBook(item.id)}>
                <Text style={styles.actionBtn}>❌ Remover</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, marginTop: 40, backgroundColor: "#f5f5f5" },
  header: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },
  bookItem: {
    padding: 10,
    backgroundColor: "#fff",
    marginBottom: 10,
    borderRadius: 8,
  },
  bookText: { fontSize: 16 },
  read: { textDecorationLine: "line-through", color: "gray" },
  actions: { flexDirection: "row", justifyContent: "space-between", marginTop: 5 },
  actionBtn: { color: "blue", marginRight: 10 },
});
