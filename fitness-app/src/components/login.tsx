import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Control, Controller, FieldPath, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signInSchema, LogInInput } from "../schemas/login";
import { supabase } from "../lib/supabase";

type FieldProps = {
  control: Control<LogInInput>;
  name: FieldPath<LogInInput>;
  label: string;
  placeholder?: string;
  secure?: boolean;
  email?: boolean;
};

function Field({
  control,
  name,
  label,
  placeholder,
  secure,
  email,
}: FieldProps) {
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

export default function LoginForm() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);

  const { control, handleSubmit, reset } = useForm<LogInInput>({
    resolver: zodResolver(signInSchema),
    mode: "onSubmit",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async ({ email, password }: LogInInput) => {
    setSubmitting(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password, });
    setSubmitting(false);

    if (error) {
      if (Platform.OS === "web") {
        window.alert(error.message);
      } else {
        Alert.alert("Login Failed", error.message);
      }
      return;
    }
    router.push("/(tabs)");
    reset();
  }
  
  return (
  <SafeAreaView style={styles.safeArea}>
    <KeyboardAvoidingView style={styles.keyboardView} behavior={Platform.OS === "ios" ? "padding" : "height"} >
      <View style={styles.container}>
        <Text style={styles.title}>Sign In</Text>
        <View style={styles.card}>
          <Field control={control} name="email" label="Email" email />
          <Field control={control} name="password" label="Password" secure />
          
          <Pressable disabled={submitting} style={({ pressed }) => [ styles.button, (pressed || submitting) && styles.buttonPressed, ]}
          onPress={handleSubmit(onSubmit)} >
            <Text style={styles.buttonText}>
              {submitting ? "Signing In..." : "Login"}
              </Text>
          </Pressable>
          
          <View style={styles.footer}>
            <Text style={styles.footerText}>Don't have an account? </Text>
            <Pressable onPress={() => router.replace("/signup")}>
              <Text style={styles.linkText}>Get Started</Text>
            </Pressable>
          </View>
        </View>
      </View>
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
    justifyContent: "center",
  },
  container: {
    width: "100%",
    paddingHorizontal: 20,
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
    paddingTop: 22,
    paddingBottom: 18,
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 15,
    fontWeight: "400",
    color: "#111111",
    marginBottom: 6,
  },
  input: {
    height: 44,
    borderWidth: 1.5,
    borderColor: "#111111",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 0,
    fontSize: 15,
    backgroundColor: "#FFFFFF",
    color: "#111111",
  },
  inputError: {
    borderColor: "#DC2626",
  },
  errorText: {
    color: "#DC2626",
    fontSize: 12,
    marginTop: 4,
    marginLeft: 4,
  },
  button: {
    backgroundColor: "#E3F0FC",
    height: 52,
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
