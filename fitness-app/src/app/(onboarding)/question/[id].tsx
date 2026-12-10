import { useLocalSearchParams } from "expo-router";
import { View, Text, StyleSheet, Pressable, TextInput } from "react-native";
import { questionList } from "@/data/questions";
import { router } from "expo-router";
import Onboarding from "@/components/Onboarding";
import { useState } from "react";
import { useOnboarding } from "@/context/OnboardingContext";


const QuestionRoute = ()  => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [selected, setSelected] = useState<string[]>([]);
  const [note, setNote] = useState("");
  const { answers, saveSelection } = useOnboarding();
  const page = Number(id);
  // Checks to see if coming from Start Screen
  if (id === "0") {
    return(
      <Onboarding title="FitQuest is here to help you!" onBack={() => router.replace("/start")} onNext={()=> router.push(`/question/${page + 1}`)}>
        <View style={styles.cardContainer}>
          <View style={styles.card}>
            <Text style={styles.cardText}>FitQuest is an application designed to help you with your fitness journey. With the help of AI, we provide you personalized workout plans, along with diet suggestions to help you maintain your goal.</Text>
          </View>
          <View style={styles.card}>
            <Text style={styles.cardText}>Before we can get started, we have a few questions we'd like to ask you to get a better understanding of your goal.</Text>
          </View>
        </View>
      </Onboarding>
    )
  } else {
    const questionDetails = questionList.find((question) => question.id === Number(id));
    // Checks for potential id errors
    if (!questionDetails) return (
      <Onboarding title="Onboarding question not found not found" onBack={() => router.push("/start")} backText="Return to Start"/>
    );
    // Saves the selected option per page in a use state
    const handleSelect = (choice: string) => {
      if (questionDetails.multiSelect) {
        if(selected.includes(choice)) {
          setSelected(selected.filter((answer) => answer !== choice))
        } else {
          setSelected([...selected, choice]);
        }
      } else {
        if (selected.includes(choice)) {
          setSelected([]);
        } else {
          setSelected([choice]);
          setNote("");
        }
      }
    }
    // Saves notes in a useState
    const handleNoteChange = (note: string) => {
      setNote(note);
      if(!questionDetails.multiSelect) {
        setSelected([]);
      }
    }
    // Tries to go to the next screen and saves data in a context
    const goNext = () => {
      if(page !== 0) {
        saveSelection(questionDetails.key, {selected: selected, note})
      }

      if (!questionList.find((question) => question.id === page+1)) {
        router.push("/signup");
      } else {
        router.push(`/question/${page + 1}`);
      }
    };
    return (
      <Onboarding 
        title={questionDetails.question} 
        onNext={goNext} 
        subtitle={questionDetails.multiSelect ? "Can select multiple" : ""} 
        nextText={questionDetails.skippable && selected.length == 0 ? "Skip" : undefined}
        nextDisabled={selected.length == 0 && !questionDetails.skippable && note.trim() === ""}
      >
        {questionDetails.options.map((answer) => (
          answer.inputField? (
            
              <View style={[styles.card, note !== "" && styles.cardSelected]} key={answer.answer}>
                <Text style={styles.cardText}>{answer.answer}</Text>
                {answer.additionalInfo ? <Text>{answer.additionalInfo}</Text> : undefined}
                <TextInput 
                    key={answer.answer}
                    value={note}
                    onChangeText={handleNoteChange}
                    style={styles.inputField}>
                </TextInput>
              </View>

          ) :
          <Pressable key={answer.answer} style={[styles.card, selected.includes(answer.answer) && styles.cardSelected]} onPress={() => handleSelect(answer.answer)}>
              <Text style={styles.cardText}>{answer.answer}</Text>
              {answer.additionalInfo ? <Text>{answer.additionalInfo}</Text> : undefined}
          </Pressable>
        ))}
      </Onboarding>
    )
  }
}

export default QuestionRoute;

const styles = StyleSheet.create({
  cardContainer: {
    gap: 10,
  },
  card: {
    backgroundColor: "#FDF5E6", 
    borderWidth: 1,
    borderColor: "#000000",
    borderRadius: 15,
    paddingHorizontal: 10,
    paddingVertical: 20,
  },
  cardSelected: {
    borderWidth: 3,
    borderColor:"#235A9F",
  },
  cardText: { 
    fontSize:20,
    // textAlign: "center"
  },
  inputField: { 
    backgroundColor: "#FFF",
    borderWidth: 1,
    borderRadius: 10,
    borderColor: "#000",
    padding: 10,
  }
})