import { useState } from "react";
import { View, TextInput, FlatList, Text, TouchableOpacity, Image } from "react-native";

export default function SearchScreen({ navigation }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const searchMovies = async (text) => {
    setQuery(text);

    if (text.length < 3) return;

    const res = await fetch(`https://www.omdbapi.com/?apikey=thewdb&s=${text}`);
    const data = await res.json();
    setResults(data.Search || []);
  };

  return (
    <View style={{ flex: 1, padding: 10, paddingTop: 40 }}>
      <TextInput
        value={query}
        onChangeText={searchMovies}
        placeholder="Search movies…"
        style={{
          borderWidth: 1,
          padding: 10,
          marginBottom: 10,
          borderRadius: 6,
        }}
      />

      <FlatList
        data={results}
        keyExtractor={(item) => item.imdbID}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => navigation.navigate("Details", { id: item.imdbID })}
          >
            <View style={{ flexDirection: "row", marginVertical: 10 }}>
              <Image
                source={{ uri: item.Poster }}
                style={{ width: 80, height: 120, borderRadius: 5 }}
              />
              <View style={{ marginLeft: 10 }}>
                <Text style={{ fontSize: 18 }}>{item.Title}</Text>
                <Text style={{ color: "gray" }}>{item.Year}</Text>
              </View>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
