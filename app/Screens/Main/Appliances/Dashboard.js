import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Button,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Alert,
} from "react-native";
import { MaterialCommunityIcons, Feather } from "@expo/vector-icons";
import ImpactStats from "../ImpactStats.js";
const BACKEND_URL = "https://app.sustainable-house.com"; // Your API endpoint

export default function AppliancesBar(){
    const [appliance, setAppliance] = useState("");
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [status, setStatus] = useState("");

    const [tempStats, setStats] = useState([
       {
         "title": "Appliance 1",
         icon: "trending-up",
         iconLib: Feather,
         "info": {
           "price": "$100",
           "energy": "N/A",
           "lifetime": "N/A",
           "quality": "N/A",
           "repairability": "N/A",
           "recyclability": "N/A",
           "otherResourceUse": "N/A",
           "compatibility": "N/A",
           "policyAlignment": "N/A"
         }
       },
       {
         "title": "Appliance 2",
         icon: "trending-up",
         iconLib: Feather,
         "info": {
           "price": "$100",
           "energy": "N/A",
           "lifetime": "N/A",
           "quality": "N/A",
           "repairability": "N/A",
           "recyclability": "N/A",
           "otherResourceUse": "N/A",
           "compatibility": "N/A",
           "policyAlignment": "N/A"
         }
      }
   ]);

    const getStats = async () => {
        try{
            setLoading(true);
            const response = await fetch(`${BACKEND_URL}/llm/getListings`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    appliance: appliance
                })
            });

            const json = await response.json();
            setStatus(json.error || "Message received");
            console.log(json)
            console.log(status);
            console.log(tempStats);
            if (json.error)
                setSuccess(false);
            else{
                console.log("Fetched Listings:", json);
                setStats(json);
                setSuccess(true);
            }
            setLoading(false);
        }
        catch (error){
            setStatus("Error: " + error);
            setSuccess(false);
            setLoading(false);
        }
    };

    return (
        <ScrollView>
            <Text style={styles.title}> Home Appliances Helper </Text>
            <Text style={styles.subtitle} > Your One Stop Shop for all your Home Shopping </Text>
            <View style={styles.input}>
                <TextInput
                    style={styles.inputText}
                    placeholder="e.g., air conditioning, dish washer, sprinklers"
                    value={appliance}
                    onChangeText={setAppliance}
                  />
                 <Button
                    title="Submit"
                    onPress={getStats}
                 />
             </View>

             {loading ? (
                <ActivityIndicator size="large" />
              ) : (success ? (
                <ImpactStats stats={tempStats || []} />
              ) : (
                <Text style={{fontSize: 16, marginTop: 5, textAlign: "center"}}> {status} </Text>)
              )}
        </ScrollView>
        // add options -- environmental impact + cost + list of links
        // llm to analyze papers?
    )
}

const styles = StyleSheet.create({
    title: {
        fontSize: 28,
        marginTop: 30,
        fontWeight: "bold",
        textAlign: "center"
    },
    subtitle: {
        fontSize: 16,
        marginTop: 10,
        textAlign: "center"
    },
    input: {
        marginTop: 5,
        flexDirection: "row",
        justifyContent: "center",
        padding: 10,
    },
    inputText: {
        backgroundColor: "#fff",
        borderWidth: 0.5,
        borderColor: 'black',
        borderRadius: 8,
        padding: 12,
        fontSize: 12,
        marginRight: 10
    }
})