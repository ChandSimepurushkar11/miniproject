import { useEffect, useState } from "react";
import { View, Text, Image, ScrollView, Button } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function DetailsScreen({ route }) {
  const { id } = route.params;
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    loadDetails();
  }, []);

  const loadDetails = async () => {
    const res = await fetch(`https://www.omdbapi.com/?apikey=thewdb&i=${id}`);
    const data = await res.json();
    setMovie(data);
  };

  const addToFavorites = async () => {
    const json = await AsyncStorage.getItem("favorites");
    let favorites = json ? JSON.parse(json) : [];

    const exists = favorites.find((m) => m.imdbID === movie.imdbID);
    if (exists) {
      alert("Already added to favorites!");
      return;
    }

    favorites.push(movie);
    await AsyncStorage.setItem("favorites", JSON.stringify(favorites));
    alert("Added to favorites ❤️");
  };

  if (!movie) return null;

  return (
    <ScrollView style={{ padding: 10 }}>
      <Image
        source={{ uri: movie.Poster }}
        style={{ width: "100%", height: 450, borderRadius: 10 }}
      />

      <Text style={{ fontSize: 30, fontWeight: "bold", marginTop: 10 }}>
        {movie.Title}
      </Text>

      <Text style={{ color: "gray" }}>{movie.Year}</Text>

      <View style={{ marginVertical: 20 }}>
        <Button title="Add to Favorites ❤️" onPress={addToFavorites} />
      </View>

      <Text style={{ fontSize: 16 }}>{movie.Plot}</Text>
    </ScrollView>
  );
}
