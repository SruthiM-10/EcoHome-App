import AsyncStorage from "@react-native-async-storage/async-storage";
import * as WebBrowser from "expo-web-browser";
import { useState, useContext } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  Button,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { UserDataContext } from "../../../../components/UserDataContext";

const BASE_URL = "https://app.sustainable-house.com"; // your backend URL

export default function Dashboard({navigation}) {
  const [loading, setLoading] = useState(false);
  const [setupStatus, setSetupStatus] = useState("");
  const [devices, setDevices] = useState([]);
  const [pastedUrl, setPastedUrl] = useState("");
  const [codeExtracted, setCodeExtracted] = useState("");
  const {userId, setUserId} = useContext(UserDataContext);


  const handleGoogleConnect = async () => {
    try {
      setLoading(true);

      const token = await AsyncStorage.getItem("auth_token");
      if (!token) throw new Error("You must be logged in first.");

      const res = await fetch(`${BASE_URL}/auth/google/connect`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(`Failed to get Google auth URL: ${errText}`);
      }

      const data = await res.json();
      const googleAuthUrl = data.auth_url;
      if (!googleAuthUrl) throw new Error("Could not get Google auth URL.");

      // Open Google's OAuth screen in browser
      const result = await WebBrowser.openBrowserAsync(googleAuthUrl);
      console.log("Browser opened:", result);

      Alert.alert(
        "Almost done!",
        "After logging in, copy the full Google URL (it will look like https://www.google.com?code=...) and paste it below to complete linking."
      );
    } catch (err) {
      console.error("Error during OAuth flow:", err);
      Alert.alert("Error", err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const extractCodeFromUrl = () => {
    try {
      if (!pastedUrl.trim())
        throw new Error("Please paste the full Google URL first.");
      const match = pastedUrl.match(/[?&]code=([^&]+)/);
      if (!match) throw new Error("No authorization code found in the URL.");
      const code = decodeURIComponent(match[1]);
      setCodeExtracted(code);
      Alert.alert("✅ Code Extracted", `Authorization code:\n${code}`);
    } catch (err) {
      Alert.alert("Error", err.message);
    }
  };

  const exchangeToken = async () => {
    try {
      if (!codeExtracted) throw new Error("No code extracted yet.");

      const token = await AsyncStorage.getItem("auth_token");
      if (!token) throw new Error("You must be logged in first.");

      setLoading(true);

      const tokenRes = await fetch(`${BASE_URL}/auth/google/token`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ code: codeExtracted }),
      });

      const tokenJson = await tokenRes.json();
      if (!tokenRes.ok) {
        console.error("Token exchange failed:", tokenJson);
        throw new Error(tokenJson.detail || "Failed to exchange token.");
      }

      Alert.alert("✅ Success", "Google account linked successfully!");
      fetchDevices(); // Immediately try fetching devices
    } catch (err) {
      console.error("Error exchanging token:", err);
      Alert.alert("Error", err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchDevices = async () => {
    try {
      const token = await AsyncStorage.getItem("auth_token");
      if (!token) throw new Error("You must be logged in first.");

      setLoading(true);
      const devicesRes = await fetch(`${BASE_URL}/auth/google/devices`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const devicesJson = await devicesRes.json();
      if (!devicesRes.ok) {
        console.error("Fetch devices failed:", devicesJson);
        throw new Error(devicesJson.detail || "Failed to fetch devices.");
      }

      setDevices(devicesJson.devices?.devices || []);
      Alert.alert("✅ Success", "Devices fetched successfully!");
    } catch (err) {
      console.error("Error fetching devices:", err);
      Alert.alert("Error", err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const setupDevices = async () => {
    try {
      for (const item of devices) {
        setSetupStatus("TRYING ..." + userId + " " + item.name.split("/").pop())
        const response = await fetch(`${BASE_URL}/api/add_thermostat`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
                id: userId,
                device_name: item.name.split("/").pop() })
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        console.log('Success:', result);
      }
      console.log("All devices have been set up.");
    } catch (error) {
      Alert.alert("Error setting up devices:", error.message);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Smart Thermostat</Text>
        <Text style={styles.subtitle}>
          Connect to your Google Nest account and view linked devices.
        </Text>

        <TouchableOpacity
          style={[styles.connectBtn, loading && styles.disabled]}
          onPress={handleGoogleConnect}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#FFF" />
          ) : (
            <Text style={styles.btnText}>Connect to Nest Account</Text>
          )}
        </TouchableOpacity>

        <View style={styles.inputSection}>
          <Text style={styles.inputLabel}>Paste the URL from Google:</Text>
          <TextInput
            style={styles.textInput}
            placeholder="https://www.google.com?code=..."
            value={pastedUrl}
            onChangeText={setPastedUrl}
            multiline
            autoCapitalize="none"
          />

          <TouchableOpacity
            style={styles.secondaryBtn}
            onPress={extractCodeFromUrl}
          >
            <Text style={styles.btnText}>Extract Code</Text>
          </TouchableOpacity>

          {codeExtracted ? (
            <TouchableOpacity
              style={styles.secondaryBtn}
              onPress={exchangeToken}
            >
              <Text style={styles.btnText}>Exchange Token</Text>
            </TouchableOpacity>
          ) : null}
        </View>
        <View>
            <TouchableOpacity
              style={styles.secondaryBtn}
              onPress={() => navigation.navigate("Thermostat Dashboard")}
            >
              <Text style={styles.btnText}>Skip to Thermostat Dashboard</Text>
            </TouchableOpacity>
        </View>

        {devices.length > 0 && (
          <>
            <Text style={styles.deviceHeader}>Linked Devices</Text>
            <FlatList
              data={devices}
              keyExtractor={(item) => item.name}
              renderItem={({ item }) => (
                <View style={styles.deviceCard}>
                  <Text style={styles.deviceName}>
                    {item.type.replace("sdm.devices.types.", "")}
                  </Text>
                  <Text style={styles.deviceId}>
                    ID: {item.name.split("/").pop()}
                  </Text>
                </View>
              )}
            />
          </>
        )}
        <Button
            title="Add Devices?"
            onPress={setupDevices}/>
        <Text>{setupStatus}</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  content: {
    paddingHorizontal: 20,
    paddingVertical: 30,
    alignItems: "center",
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: "#6B7280",
    textAlign: "center",
    marginBottom: 30,
  },
  connectBtn: {
    backgroundColor: "#4285F4",
    paddingVertical: 15,
    borderRadius: 10,
    width: "100%",
    alignItems: "center",
    marginBottom: 20,
  },
  secondaryBtn: {
    backgroundColor: "#34A853",
    paddingVertical: 12,
    borderRadius: 10,
    width: "100%",
    alignItems: "center",
    marginTop: 10,
  },
  disabled: {
    opacity: 0.6,
  },
  btnText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "600",
  },
  inputSection: {
    width: "100%",
    marginTop: 20,
  },
  inputLabel: {
    fontSize: 15,
    color: "#111827",
    marginBottom: 8,
  },
  textInput: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    padding: 10,
    fontSize: 14,
    backgroundColor: "#FFF",
    minHeight: 60,
    textAlignVertical: "top",
  },
  deviceHeader: {
    fontSize: 18,
    fontWeight: "600",
    marginTop: 25,
    color: "#111827",
  },
  deviceCard: {
    backgroundColor: "#FFF",
    width: "100%",
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  deviceName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },
  deviceId: {
    fontSize: 13,
    color: "#6B7280",
    marginTop: 4,
  },
});

