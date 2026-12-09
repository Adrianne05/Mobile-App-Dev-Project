import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Control, Controller, FieldPath, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signUpSchema, SignUpInput } from "../schemas/signup";

type FieldProps = {
  control: Control<SignUpInput>;
  name: FieldPath<SignUpInput>;
  label: string;
  placeholder?: string;
  secure?: boolean;
  email?: boolean;
};

function Field({ control, name, label, placeholder, secure, email,}: FieldProps) {
  return (
  <View style={styles.inputGroup}>
    <Text style={styles.label}>{label}</Text>
    <Controller
    control={control}
    name={name}
    render={({
      field: { onChange, onBlur, value },
      fieldState: { error },
    }) => (
    <>
    <TextInput
    style={[styles.input, error && styles.inputError]}
    placeholder={placeholder}
    placeholderTextColor="#999"
    secureTextEntry={secure}
    keyboardType={email ? "email-address" : "default"}
    autoCapitalize={email || secure ? "none" : "sentences"}
    onChangeText={onChange}
    onBlur={onBlur}
    value={value}
    />
    {error && <Text style={styles.errorText}>{error.message}</Text>}
    </>
    )}
    />
    </View>
  );
}

export default function SignUpForm() {
  const router = useRouter();
  const { control, handleSubmit, reset } = useForm<SignUpInput>({
    resolver: zodResolver(signUpSchema),
    mode: "onSubmit",
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  function onSubmit({ password, confirmPassword, ...safe }: SignUpInput) {
    console.log("onSubmit fired", safe);
    const msg = JSON.stringify(safe, null, 2);
    if (Platform.OS === "web") {
      window.alert(msg);
    } else {
      Alert.alert("Valid", msg);
    }
    reset();
  }
  
  return (
  <SafeAreaView style={styles.safeArea}>
    <KeyboardAvoidingView
    style={styles.keyboardView}
    behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
      contentContainerStyle={styles.scrollContent}
      keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>Create Account</Text>
        <View style={styles.card}>
          <Field control={control} name="firstName" label="First Name" placeholder="Harry"/>
           <Field control={control} name="lastName" label="Last Name" placeholder="Potter" />
           <Field control={control} name="email" label="Email" placeholder="harrypotter@sait.ca" email />
           <Field control={control} name="password" label="Password" placeholder="Enter password" secure />
           <Field control={control} name="confirmPassword" label="Confirm Password" placeholder="Confirm password" secure />
           
           <Pressable
           style={({ pressed }) => [styles.button, pressed && styles.buttonPressed,]} onPress={handleSubmit(onSubmit)}>
            <Text style={styles.buttonText}>Sign Up</Text>
            </Pressable>
            
            <View style={styles.footer}>
              <Text style={styles.footerText}>Already have an account? </Text>
              <Pressable onPress={() => router.replace("/login")}>
                <Text style={styles.linkText}>Sign In</Text>
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  title: {
    fontSize: 34,
    fontWeight: "500",
    color: "#111111",
    textAlign: "center",
    marginBottom: 16,
  },
  card: {
    backgroundColor: "#FDF5E6", 
    borderWidth: 1,
    borderColor: "#111111",
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingTop: 20,
    paddingBottom: 18,
  },
  inputGroup: {
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    fontWeight: "400",
    color: "#111111",
    marginBottom: 5,
  },
  input: {
    height: 40, 
    borderWidth: 1.5,
    borderColor: "#111111",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 0,
    fontSize: 14,
    backgroundColor: "#FFFFFF",
    color: "#111111",
  },
  inputError: {
    borderColor: "#DC2626",
  },
  errorText: {
    color: "#DC2626",
    fontSize: 12,
    marginTop: 2, 
    marginLeft: 4,
  },
  button: {
    backgroundColor: "#E3F0FC", 
    height: 50,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: "#111111",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 2,
    elevation: 2,
  },
  buttonPressed: {
    opacity: 0.75,
  },
  buttonText: {
    color: "#111111",
    fontSize: 18,
    fontWeight: "500",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 16,
  },
  footerText: {
    color: "#111111",
    fontSize: 13,
  },
  linkText: {
    color: "#3B5998",
    fontSize: 13,
    fontWeight: "500",
  },
});
