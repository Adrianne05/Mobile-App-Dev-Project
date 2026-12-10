import { StyleSheet, Text, View, TextInput, ScrollView } from 'react-native'
import {useState} from "react";
import {exercises} from "@/data/exercises";

export default function searchExercise() {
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
    marginBottom: 10
  },

  name: {
    fontSize: 15,
    fontWeight: "bold"
  },

  description: {
    fontSize: 12,
    color: "#777a81"
  }
})