import { StyleSheet, Text, View, TextInput, ScrollView, Pressable} from 'react-native'
import {useState} from "react";
import {exercises} from "@/data/exercises";
import {useSaved} from "@/context/SavedContext";

export default function searchExercise() {
  const {saved, save} = useSaved();
  const [search, setSearch] = useState("");
  const result = exercises.filter((a) => 
    a.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <ScrollView contentContainerStyle = {styles.content}>
      {/* search bar */}
      <TextInput
      style = {styles.searchBar}
      placeholder = "Search for exercises"
      value = {search}
      onChangeText = {setSearch}/>

      {/* results */}
      {search.length > 0 && (
        result.map((b) => (
          <View key = {b.id} style = {styles.card}>
            <Text style = {styles.name}>{b.name}</Text>
            <Text style = {styles.description}>{b.category}, {b.equipment}</Text>

            <Pressable 
            style = {styles.save} 
            onPress = {() => save(b)}>
              <Text style = {styles.saveWorkout}>
                {saved.find((e) => e.id === b.id) ? "Saved" : "Save"}
              </Text>
            </Pressable>
          </View>
        ))
      )}

      {/* no results */}
      {search.length > 0 && result.length === 0 && (
        <Text style = {styles.description}>No exercise found</Text>
      )}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  content: {
    padding: 16
  },

  searchBar: {
    backgroundColor: "#FFF5E4",
    borderWidth: 2,
    borderRadius: 15,
    padding: 10,
    fontSize: 20,
    marginBottom: 20
  },

  card: {
    backgroundColor: "#FFF5E4",
    borderRadius: 15,
    padding: 10,
    marginBottom: 10,
    alignItems: "flex-start"
  },

  name: {
    fontSize: 15,
    fontWeight: "bold"
  },

  description: {
    fontSize: 12,
    color: "#777a81"
  },

  save: {
    backgroundColor: "#5a85fd",
    borderRadius: 10,
    paddingVertical: 6,
    paddingHorizontal: 14,
    marginTop: 10
  }
})