import React, {useState} from "react";
import { View, Text, StyleSheet, ActivityIndicator, ScrollView, Button, TouchableOpacity} from 'react-native';


export default function Menu({navigation}){
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style= {styles.button}>
      <TouchableOpacity
           onPress={() => navigation.navigate("Thermostat Dashboard")}
       >
           <Text style={{fontSize: 16,
                         marginLeft: 10,
                         marginTop: 30,
                         marginBottom: 15,
                         fontWeight: "600",
                         width: '10%'}}>
           Back
           </Text>
       </TouchableOpacity>
       <View style={{marginBottom: 15}}>
        <Button
          title="Thermostat"
          onPress={() => navigation.navigate('Thermostat Statistics')}
          />
        </View>
        <View style = {{marginBottom: 15}}>
        <Button
           title="SmartPantry Dashboard"
           onPress={() => navigation.navigate('SmartPantry Dashboard')}
            />
        </View>
        <View style = {{marginBottom: 15}}>
        <Button
            title = "Appliances Dashboard"
            onPress={() => navigation.navigate("Appliances Dashboard")}
           />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
  },
  button:{
    marginTop: 24,
  }
});