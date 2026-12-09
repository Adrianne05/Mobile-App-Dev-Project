import { StyleSheet, Text, View, ScrollView } from 'react-native'
import { useLocalSearchParams } from "expo-router";
import { meals } from "@/data/meals";

export default function FoodDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const meal = meals.find((a) => a.id === Number(id));

  return (
    <ScrollView contentContainerStyle = {styles.container}>
      <View style={styles.box}></View>

      <View style={styles.titleCal}>
        <Text style={styles.name}>{meal?.name}</Text>

        <View style={styles.calorieBorder}>
          <Text style={styles.calories}>{meal?.calories}Kcal</Text>
        </View>
      </View>

      {/* nutrition summary box */}
      <View style={styles.nutritionBox}>
        <Text style={styles.nutritionTitle}>Nutrition Summary</Text>

        <View style={styles.nutritionCard}>

          {/* carbs */}
          <View style={styles.nutritionRow}>
            <Text style={styles.nutritionName}>Carbs</Text>
            <View style={styles.border}>
              <Text style={styles.amount}>{meal?.carbs}</Text>
            </View>
          </View>

          {/* fat */}
          <View style={styles.nutritionRow}>
            <Text style={styles.nutritionName}>Fat</Text>
            <View style={styles.border}>
              <Text style={styles.amount}>{meal?.fat}</Text>
            </View>
          </View>

          {/* protein */}
          <View style={styles.nutritionRow}>
            <Text style={styles.nutritionName}>Protein</Text>
            <View style={styles.border}>
              <Text style={styles.amount}>{meal?.protein}</Text>
            </View>
          </View>

        </View>
      </View>

      <View style = {styles.viewRecipeBox}>
        <Text style = {styles.viewRecipe}>View Recipe</Text>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 12
  },

  box: {
    height: 250,
    backgroundColor: "#DCEBFF",
    borderRadius: 20,
    borderWidth: 2,
    margin: 10
  },

  titleCal: {
    marginHorizontal: 10
  },

  name: {
    fontWeight: "bold",
    fontSize: 20
  },

  calorieBorder: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginTop: 4,
    alignSelf: "flex-start"
  },

  calories: {
    fontSize: 15
  },

  nutritionBox: {
    marginTop: 24,
    borderWidth: 1,
    borderRadius: 12,
    padding: 15,
    backgroundColor: "#FFF5E4"
  },

  nutritionTitle: {
    fontSize: 20,
    fontWeight: "bold"
  },

  nutritionCard: {
    backgroundColor: "white",
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    marginTop: 15,
    marginBottom: 10
  },

  nutritionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 8
  },

  nutritionName: {
    fontSize: 20,
    fontWeight: "bold"
  },

  border: {
    backgroundColor: "orange",
    borderWidth: 1,
    borderRadius: 12,
    paddingVertical: 6,
    width: 80,
    alignItems: "center",
  },

  amount: {
    fontWeight: "bold"
  },

  viewRecipeBox: {
    backgroundColor: "#DCEBFF",
    marginTop: 20
  }
})