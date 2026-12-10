import { ReactNode } from "react";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text, Pressable } from "react-native";
import { router } from "expo-router";

type OnboardingProp = {
  title: string;
  subtitle?: string;
  children?: ReactNode;
  onBack?: () => void;
  backText?: string;
  onNext?: () => void;
  nextText?: string;
  nextDisabled?: boolean
};

const Onboarding = ({title, subtitle, children, onBack, onNext, backText, nextText, nextDisabled}: OnboardingProp) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.centerContainer}>
        <View style={styles.titleCard}>
          <Text style={styles.titleText}>{title}</Text>
          {subtitle ? <Text style={styles.subtitleText}>{subtitle}</Text> : null}
        </View>
        {children}
      </View>
      <View style={styles.bottomContainer}>
          <Pressable style={[styles.button, styles.backButtonColour]} onPress={onBack ?? (() => router.back())}>
            <Text style={styles.buttonText}>{backText ?? "Back"}</Text>
          </Pressable>
          {onNext && <Pressable style={[styles.button, styles.continueButtonColour, nextDisabled && styles.disabledButton]} onPress={onNext} disabled={nextDisabled}>
            <Text style={styles.buttonText}>{nextText ?? "Continue"}</Text>
          </Pressable>}
        </View>
    </SafeAreaView>
  )
}

export default Onboarding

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
    alignSelf: "stretch",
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
  subtitleText: {
    fontSize: 15,
    color:"#545454",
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
  },
  disabledButton: {
    opacity: 0.6,
  }
})