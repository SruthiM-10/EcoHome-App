import React, { useState } from "react";
import Cards from "./Cards.js";
import UserInput from "./User_Input.js";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
  Button, TouchableOpacity
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialCommunityIcons, Feather } from "@expo/vector-icons";

export default function Thermostat({ navigation }) {
  return (
    <SafeAreaView>
     <TouchableOpacity
         onPress={() => navigation.navigate("Menu")}
     >
         <Text style={{fontSize: 16,
                       marginLeft: 10,
                       marginTop: 30,
                       fontWeight: "600",
                       width: '10%'}}>
         Back
         </Text>
     </TouchableOpacity>
     <TouchableOpacity
              onPress={() => navigation.navigate("Thermostat Dashboard")}
          >
              <Text style={{fontSize: 16,
                            marginLeft: 10,
                            fontWeight: "600",
                            width: '100%',
                            color: 'blue',
                            textDecorationLine: 'underline',}}>
              Set Up Thermostat
              </Text>
          </TouchableOpacity>
      <ScrollView contentContainerStyle={styles.container}>
        <Cards />
      </ScrollView>
    </SafeAreaView>
    // add NEST API for real time integration
    // calculate how long it will take to bring the temperature back up to current by the time user comes home
    // what if user comes home early? or too late? Calculate from the point user overrides?
    // combine multiple calendars in the household
    // actually calculate energy savings, cost savings, carbon savings, and etc.
    // notifications for user input for whether they're leaving the house
    // allow multiple devices per user -> this means allowing them to choose so that I know which one to adjust
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
  },
  button: {
    marginTop: 24,
  }
});
