import React, { useEffect, useState } from "react";
import { View, Text, FlatList, Image, TouchableOpacity } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function FavoritesScreen({ navigation }) {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const loadFavorites = async () => {
      const json = await AsyncStorage.getItem("favorites");
      if (json) setFavorites(JSON.parse(json));
    };

    const unsubscribe = navigation.addListener("focus", loadFavorites);
    return unsubscribe;
  }, [navigation]);

  // EMPTY STATE
  if (favorites.length === 0) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          paddingTop: 40, // 🔥 added space from top
        }}
      >
        <Text>No favorites added yet ❤️</Text>
      </View>
    );
  }

  // LIST VIEW
  return (
    <View style={{ flex: 1, paddingTop: 40 }}> {/* 🔥 added top padding here */}
      <FlatList
        data={favorites}
        keyExtractor={(item) => item.imdbID}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => navigation.navigate("Details", { id: item.imdbID })}
          >
            <View style={{ flexDirection: "row", margin: 15 }}>
              <Image
                source={{ uri: item.Poster }}
                style={{ width: 80, height: 120, borderRadius: 8 }}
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
