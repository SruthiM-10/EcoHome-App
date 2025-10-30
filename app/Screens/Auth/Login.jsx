import React, { useState, useContext } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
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
import { MaterialCommunityIcons, Feather, Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useHeaderHeight } from "@react-navigation/elements";
import { UserDataContext } from "../../../components/UserDataContext";

const { width, height } = Dimensions.get("window");

const BASE_URL = "https://app.sustainable-house.com";

export default function Login({ navigation }) {
  const [email, setEmail] = useState("");
  const [pwd, setPwd] = useState("");
  const {userId, setUserId} = useContext(UserDataContext)
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);

  const height = useHeaderHeight();

  const onLogin = async () => {
    if (!email || !pwd) {
      Alert.alert("Missing info", "Please enter both email and password.");
      return;
    }
    try {
      setLoading(true);

      const details = { username: email, password: pwd };
      const formBody = Object.keys(details)
        .map(
          (key) =>
            encodeURIComponent(key) + "=" + encodeURIComponent(details[key])
        )
        .join("&");

      const res = await fetch(`${BASE_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
        },
        body: formBody,
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        const msg = data?.detail || `Login failed (HTTP ${res.status}).`;
        throw new Error(msg);
      }

      const token = data.access_token;
      if (token) {
        await AsyncStorage.setItem("auth_token", token);
        navigation.navigate("Dashboard");
      } else {
        throw new Error("Login successful, but no token received.");
      }
      try{
       setUserId(data.id);
      }
      catch (err){
          Alert.alert("User ID Error", err.message || "Something went wrong.");
       }
    } catch (err) {
      Alert.alert("Login Error", err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };


  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        // keyboardVerticalOffset={Platform.OS === "ios" ? 8 : 0}
        keyboardVerticalOffset={height + 47}
        enabled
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
              <Text style={styles.title}>Welcome Back</Text>
              <Text style={styles.subtitle}>
                Sign in to your EcoHome account
              </Text>

              <Text style={styles.Regtitle}>Sign In</Text>
              <Text style={styles.infoTxt}>
                Access your smart thermostat controls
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
                    placeholder="Enter password"
                    placeholderTextColor="#999"
                    secureTextEntry={!showPwd}
                    textContentType="password"
                    autoComplete="password"
                    keyboardType="default"
                    autoCapitalize="none"
                    autoCorrect={false}
                    value={pwd}
                    onChangeText={setPwd}
                    style={[styles.input, { paddingRight: 36 }]}
                    returnKeyType="done"
                  />
                  <TouchableOpacity
                    onPress={() => setShowPwd((v) => !v)}
                    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                    style={{ position: "absolute", right: 12 }}
                  >
                    <MaterialCommunityIcons
                      name={showPwd ? "eye-off-outline" : "eye-outline"}
                      size={20}
                      color="#999"
                    />
                  </TouchableOpacity>
                </View>
              </View>

              <TouchableOpacity
                style={styles.getStartedBtn}
                onPress={onLogin}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="#FFF" />
                ) : (
                  <Text style={styles.getStartedText}>Sign In</Text>
                )}
              </TouchableOpacity>

              <View style={styles.signUpRow}>
                <Text style={{ color: "#666", fontSize: 16 }}>
                  Don&apos;t have an account?{" "}
                </Text>
                <TouchableOpacity
                  onPress={() => navigation.navigate("Register")}
                >
                  <Text
                    style={{
                      color: "#fa8939",
                      fontSize: 16,
                      fontWeight: "600",
                    }}
                  >
                    Register
                  </Text>
                </TouchableOpacity>
              </View>

              {/* Extra space so last input isn't covered */}
              <View style={{ height: 24 }} />
            </View>
          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f4f4f4", padding: 5 },
  scrollContent: { paddingBottom: 16 },
  centerWrap: { alignItems: "center" },
  formWrap: { marginBottom: 30, width: "100%", alignItems: "center" },

  iconWrapper: {
    backgroundColor: "#629cf8",
    padding: 20,
    borderRadius: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  title: { fontSize: 28, fontWeight: "700", marginBottom: 5 },
  Regtitle: { fontSize: 25, fontWeight: "700", marginBottom: 5 },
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
  input: { flex: 1, fontSize: 16, color: "#000" },

  getStartedBtn: {
    backgroundColor: "#629cf8",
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

  signUpRow: { flexDirection: "row", justifyContent: "center", marginTop: 20 },
});
