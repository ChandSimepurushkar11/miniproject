import { useEffect, useState } from "react";
import { View, Text, FlatList, Image, TouchableOpacity, Button } from "react-native";

export default function HomeScreen({ navigation }) {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    const res = await fetch("https://www.omdbapi.com/?apikey=thewdb&s=avengers");
    const data = await res.json();
    setMovies(data.Search || []);
  };

  return (
    <View style={{ flex: 1, padding: 10 }}>

      {/* Move buttons DOWN */}
      <View style={{ marginTop: 40 }}>
        <Button title="FAVORITES ❤️" onPress={() => navigation.navigate("Favorites")} />

        <View style={{ height: 20 }} /> {/* bigger spacing */}

        <Button title="SEARCH MOVIES" onPress={() => navigation.navigate("Search")} />
      </View>

      <FlatList
        data={movies}
        keyExtractor={(item) => item.imdbID}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => navigation.navigate("Details", { id: item.imdbID })}
          >
            <View style={{ flexDirection: "row", marginVertical: 15 }}>
              <Image
                source={{ uri: item.Poster }}
                style={{ width: 100, height: 150, borderRadius: 8 }}
              />
              <View style={{ marginLeft: 10, justifyContent: "center" }}>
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
