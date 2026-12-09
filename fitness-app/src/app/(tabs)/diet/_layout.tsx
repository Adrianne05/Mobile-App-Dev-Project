import {Stack} from "expo-router";

export default function CoursesStack() {
    return (
        <Stack>
            <Stack.Screen name = "index" options = {{headerShown: false}}/> 
            <Stack.Screen name = "[id]/index" options = {{title: "Food Details"}}/>
            <Stack.Screen name = "[id]/recipe" options = {{title: "Recipe"}}/>
        </Stack>
    )
}