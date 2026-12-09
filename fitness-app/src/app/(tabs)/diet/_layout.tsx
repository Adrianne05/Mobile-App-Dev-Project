import {Stack} from "expo-router";

export default function DietStack() {
    return (
        <Stack>
            <Stack.Screen name = "index" options = {{headerShown: false}}/> 
        </Stack>
    )
}