import { useLocalSearchParams } from "expo-router";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { questionList } from "@/data/questions";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";



const QuestionRoute = ()  => {
  const { id } = useLocalSearchParams<{ id: string }>();
  if (id === "0") {
    return(
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.centerContainer}>
          <View style={styles.titleCard}>
            <Text style={styles.titleText}>
              FitQuest is here to help you!
            </Text>
          </View>
          <View style={styles.card}>
            <Text style={styles.cardText}>FitQuest is an application designed to help you with your fitness journey. With the help of AI, we provide you personalized workout plans, along with diet suggestions to help you maintain your goal.</Text>
          </View>
          <View style={styles.card}>
            <Text style={styles.cardText}>Before we can get started, we have a few questions we'd like to ask you to get a better understanding of your goal.</Text>
          </View>
        </View>
        <View style={styles.bottomContainer}>
          <Pressable style={[styles.button, styles.backButtonColour]}>
            <Text style={styles.buttonText}>Back</Text>
          </Pressable>
          <Pressable style={[styles.button, styles.continueButtonColour]}>
            <Text style={styles.buttonText}>Continue</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    )
  } else {
    const questionDetails = questionList.find((question) => question.id === Number(id));
    if (!questionDetails) return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.centerContainer}>
          <View style={[styles.titleCard]}>
            <Text style={styles.titleText}>Onboarding question not found not found</Text>
          </View>
        </View>
        <View style={styles.bottomContainer}>
          <Pressable style={[styles.button, styles.backButtonColour]} onPress={() => router.push("/start")}>
            <Text style={styles.buttonText}>Return to Start</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }
}

export default QuestionRoute;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal:20,
    marginBottom: 10
  },
  centerContainer :{ 
    flex: 2,
    justifyContent:"center",
    gap: 10,
  },
  bottomContainer: {
    flexDirection: "row",
    gap: 30,
  },
  titleCard: {
    paddingHorizontal: 10,
    paddingVertical: 40,
    alignItems:"center",
    borderWidth: 1,
    borderRadius: 15,
    borderColor: "#000000",
    backgroundColor:"#E2F1FF",
  },
  titleText: {
    fontSize: 24,
    textAlign: "center",
  },
  card: {
    backgroundColor: "#FDF5E6", 
    borderWidth: 1,
    borderColor: "#000000",
    borderRadius: 15,
    paddingHorizontal: 10,
    paddingVertical: 20,
  },
  cardText: { 
    fontSize:20,
    textAlign: "center"
  },
  button: {
    borderWidth: 1,
    borderRadius:15,
    borderColor: "#000000",
    paddingHorizontal: 30,
    paddingVertical: 15,
  },
  buttonText: {
    fontSize: 20,
  },
  continueButtonColour: {
    backgroundColor: "#E2F1FF"
  },
  backButtonColour: {
    backgroundColor: "#FDF5E6"
  }
})