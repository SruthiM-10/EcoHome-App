import React, { useState, useEffect, useContext } from "react";
import {
  View,
  Text,
  Button,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import { UserDataContext } from "../../../../components/UserDataContext";

export default function Thermostat_Status() {
  const [status, setStatus] = useState("Loading...");
  const [loading, setLoading] = useState(false);
  const {
    overrideTrigger,
    setOverrideTrigger,
    thermostatStatus,
    timeAway,
    setTimeAway,
    IPv4,
    setEnergySaved,
    setCostSaved,
    userId
  } = useContext(UserDataContext);
  const [away, setAway] = useState(false);

  const post_backendUrl = IPv4 + "/api/override_thermostat";
  const get_backendUrl = IPv4 + "/api/sync_thermostat";
  const post_settemp_url = IPv4 + "/api/set_thermostat_temp";


const fetchStatus = async () => {
  try {
    let json2 = {};

    if (overrideTrigger) {
      setLoading(true);

      const response = await fetch(post_backendUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          away: thermostatStatus,
          id: userId,
          device_name: "all",
          time: timeAway,
        }),
      });

      const json = await response.json();
      setStatus(json.message || json.error || "No message");
      if (status.length > 50) setAway(true);
      setOverrideTrigger(false);
      await new Promise((resolve) => setTimeout(resolve, 2000));
    }

    setLoading(true);
    const response2 = await fetch(`${get_backendUrl}?id=${userId}`, {
      method: "GET"
    });

    if (!response2.ok) {
         throw new Error(`Sync failed with status: ${response2.status}`);
    }

    json2 = await response2.json();

    if (json2.energy_saved !== undefined) {
        setEnergySaved(String(json2.energy_saved));
    }
    if (json2.cost_saved !== undefined) {
        setCostSaved(String(json2.cost_saved));
    }

    // Update local 'away' state
    if (json2.away !== undefined) {
      setAway(json2.away);
    }

    setStatus(json2.message || json2.error || "Sync complete");

  } catch (error) {
    console.error("Fetch Status Error:", error);
    setStatus("Error: " + error.message);
  } finally {
    setLoading(false);
  }
 };

  const changeTemp = async () => {
    setLoading(true);
    setStatus("Calculating savings...");
    try {
        const response = await fetch(IPv4 + "/api/set_thermostat_temp", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                id: userId,
             }),
        });
        const json = await response.json();

        await fetchStatus();
        setStatus(json.message || json.error || "Savings calculation complete!");
        } catch (error) {
            setStatus("Error during calculation: " + error.message);
        } finally {
            setLoading(false);
        }
  }

  useEffect(() => {
    if (overrideTrigger) fetchStatus();
  }, [overrideTrigger]);

  useEffect(() => {
    fetchStatus();
  }, []);

  return (
    <View style={styles.container}>
      {/* {loading ? <ActivityIndicator size="large" /> : <Text>{status}</Text>} */}
      <View style={styles.buttonContainer}>
        <Button title="Sync Thermostat" onPress={() => fetchStatus()} />
        <Text style={{marginTop: 5}}>{status}</Text>
        {away ? <Button title="Set Thermostat Temp" onPress={() => changeTemp()} /> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "top",
    alignItems: "center",
    padding: 24,
  },
  buttonContainer: {
    marginTop: 12,
  },
  title: {
    fontSize: 24,
    marginBottom: 16,
  },
});
