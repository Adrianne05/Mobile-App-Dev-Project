import { StyleSheet, Text, View } from 'react-native'
import {useLocalSearchParams} from "expo-router";

const FoodDetails = () => {
  const {id} = useLocalSearchParams<{id: string}>();

  return (
    <View>
      <Text>Food Details for meal {id}</Text>
    </View>
  )
}

export default FoodDetails;

const styles = StyleSheet.create({})