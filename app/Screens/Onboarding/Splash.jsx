// Splash.jsx
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";
import { MaterialCommunityIcons, Feather } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Splash({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      {/* TOP/CENTER CONTENT */}
      <View style={styles.centerWrap}>
        {/* Icon */}
        <View style={styles.iconWrapper}>
          <MaterialCommunityIcons name="thermometer" size={40} color="white" />
        </View>

        {/* Title */}
        <Text style={styles.title}>EcoHome</Text>

        {/* Subtitle */}
        <Text style={styles.subtitle}>
          Smart thermostat control at your fingertips. Save energy, stay
          comfortable.
        </Text>

        {/* Features */}
        <View style={styles.featuresRow}>
          <View style={styles.featureCard}>
            <MaterialCommunityIcons
              name="cellphone"
              size={28}
              color="#FF6A00"
            />
            <Text style={styles.featureText}>Mobile First</Text>
          </View>
          <View style={styles.featureCard}>
            <Feather name="zap" size={28} color="#007BFF" />
            <Text style={styles.featureText}>Energy Saving</Text>
          </View>
        </View>
      </View>

      {/* BOTTOM ACTIONS */}
      <View style={styles.bottomBlock}>
        <TouchableOpacity
          style={styles.getStartedBtn}
          onPress={() => navigation.navigate("Register")}
        >
          <Text style={styles.getStartedText}>Get Started</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.loginBtn}
          onPress={() => navigation.navigate("Login")}
        >
          <Text style={styles.loginText}>Already have an account?</Text>
        </TouchableOpacity>

        <View style={styles.footer}>
          <Feather name="shield" size={14} color="#999" />
          <Text style={styles.footerText}>Secure & Privacy Focused</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f4f4",
    // alignItems: "center",
    // justifyContent: "center",
    // paddingHorizontal: 24,
  },
  centerWrap: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 10,
  },

  bottomBlock: {
    // width: "100%",
    alignItems: "center",
    gap: 12,
    paddingBottom: 24,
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
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    textAlign: "center",
    color: "#666",
    marginBottom: 28,
  },
  featuresRow: {
    flexDirection: "row",
    gap: 20,
    marginBottom: 30,
  },
  featureCard: {
    backgroundColor: "#FFF",
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  featureText: {
    marginTop: 8,
    fontWeight: "500",
    fontSize: 16,
  },
  getStartedBtn: {
    backgroundColor: "#fa8939",
    paddingVertical: 12,
    // paddingHorizontal: 40,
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
  loginBtn: {
    paddingVertical: 12,
    // paddingHorizontal: 40,
    borderRadius: 10,
    backgroundColor: "white",
    marginBottom: 10,
    width: "90%",
  },
  loginText: {
    fontSize: 16,
    fontWeight: "500",
    textAlign: "center",
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  footerText: {
    fontSize: 12,
    color: "#999",
  },
});
