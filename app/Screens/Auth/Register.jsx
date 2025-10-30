import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Dimensions,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ActivityIndicator,
  TouchableWithoutFeedback,
  Keyboard,
  StatusBar,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
const { width, height } = Dimensions.get("window");

const BASE_URL = "https://app.sustainable-house.com";

export default function Register({ navigation }) {
  const [email, setEmail] = useState("");
  const [pwd, setPwd] = useState("");
  const [confirmPwd, setConfirmPwd] = useState("");
  const [loading, setLoading] = useState(false);

  const onRegister = async () => {
    if (!email || !pwd || !confirmPwd) {
      Alert.alert(
        "Missing info",
        "Please fill email and both password fields."
      );
      return;
    }
    if (pwd !== confirmPwd) {
      Alert.alert("Password mismatch", "Passwords do not match.");
      return;
    }
    try {
      setLoading(true);
      const res = await fetch(`${BASE_URL}/auth/register`, {
        method: "POST",
        headers: {
          accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password: pwd }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        const msg =
          data?.message ||
          data?.error ||
          `Register failed (HTTP ${res.status}).`;
        throw new Error(msg);
      }

      Alert.alert(
        "Success",
        "Account created. Please verify from your email and sign in.",
        [{ text: "OK", onPress: () => navigation.navigate("Login") }]
      );
    } catch (err) {
      Alert.alert("Register error", err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* <StatusBar barStyle="dark-content" /> */}
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={Platform.OS === "ios" ? 8 : 0}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
          <ScrollView
            style={{ flex: 1 }}
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            bounces={false}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.centerWrap}>
              {/* Icon */}
              <View style={styles.iconWrapper}>
                <MaterialCommunityIcons
                  name="thermometer"
                  size={40}
                  color="white"
                />
              </View>

              {/* Title */}
              <Text style={styles.title}>EcoHome</Text>
              <Text style={styles.subtitle}>Smart Thermostat Control</Text>

              <Text style={styles.Regtitle}>Create Account</Text>
              <Text style={styles.infoTxt}>
                Join EcoHome to control your home temperature
              </Text>

              <View style={styles.formWrap}>
                {/* Email */}
                <View style={styles.inputContainer}>
                  <MaterialCommunityIcons
                    name="email-outline"
                    size={20}
                    color="#999"
                    style={{ marginRight: 8 }}
                  />
                  <TextInput
                    placeholder="Enter your email"
                    placeholderTextColor="#999"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                    value={email}
                    onChangeText={setEmail}
                    style={styles.input}
                    returnKeyType="next"
                  />
                </View>

                {/* Password */}
                <View style={styles.inputContainer}>
                  <MaterialCommunityIcons
                    name="lock-outline"
                    size={20}
                    color="#999"
                    style={{ marginRight: 8 }}
                  />
                  <TextInput
                    placeholder="Create a password"
                    placeholderTextColor="#999"
                    secureTextEntry
                    autoCapitalize="none"
                    autoCorrect={false}
                    value={pwd}
                    onChangeText={setPwd}
                    style={styles.input}
                    returnKeyType="next"
                  />
                </View>

                {/* Confirm Password */}
                <View style={styles.inputContainer}>
                  <MaterialCommunityIcons
                    name="lock-outline"
                    size={20}
                    color="#999"
                    style={{ marginRight: 8 }}
                  />
                  <TextInput
                    placeholder="Confirm your password"
                    placeholderTextColor="#999"
                    secureTextEntry
                    autoCapitalize="none"
                    autoCorrect={false}
                    value={confirmPwd}
                    onChangeText={setConfirmPwd}
                    style={styles.input}
                    returnKeyType="done"
                  />
                </View>
              </View>

              <TouchableOpacity
                style={styles.getStartedBtn}
                onPress={onRegister}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="#FFF" />
                ) : (
                  <Text style={styles.getStartedText}>Get Started</Text>
                )}
              </TouchableOpacity>

              <View style={styles.signInRow}>
                <Text style={{ color: "#666", fontSize: 16 }}>
                  Already have an account?{" "}
                </Text>
                <TouchableOpacity onPress={() => navigation.navigate("Login")}>
                  <Text
                    style={{
                      color: "#fa8939",
                      fontSize: 16,
                      fontWeight: "600",
                    }}
                  >
                    Sign in
                  </Text>
                </TouchableOpacity>
              </View>

              {/* Extra bottom space so last input isn't covered */}
              <View style={{ height: 24 }} />
            </View>
          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f4f4",
    padding: 5,
  },
  scrollContent: {
    paddingBottom: 16,
  },
  centerWrap: {
    alignItems: "center",
  },
  formWrap: {
    marginBottom: 30,
    width: "100%",
    alignItems: "center",
  },
  iconWrapper: {
    backgroundColor: "#fa8939",
    padding: 20,
    borderRadius: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 5,
  },
  Regtitle: {
    fontSize: 25,
    fontWeight: "700",
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 18,
    textAlign: "center",
    color: "#666",
    marginBottom: 48,
  },
  infoTxt: {
    fontSize: 18,
    textAlign: "center",
    color: "#666",
    marginBottom: 30,
    padding: 5,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingLeft: 10,
    marginTop: 5,
    marginBottom: 8,
    borderRadius: 10,
    backgroundColor: "white",
    width: "95%",
    height: height * 0.06,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: "#000",
  },
  getStartedBtn: {
    backgroundColor: "#ef7c2aff",
    paddingVertical: 12,
    borderRadius: 10,
    width: "90%",
    marginBottom: 5,
  },
  getStartedText: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
  },
  signInRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 20,
  },
});
