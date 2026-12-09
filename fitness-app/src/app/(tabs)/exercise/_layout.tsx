import {Stack} from "expo-router";

export default function CoursesStack() {
    return (
        <Stack>
            <Stack.Screen name = "index" options = {{headerShown: false}}/> 
            <Stack.Screen name = "searchExercise"/>
        </Stack>
    )
}