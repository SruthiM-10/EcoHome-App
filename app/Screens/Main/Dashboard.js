 import React, { useState } from "react";
 import ImpactStats from "./ImpactStats.js";
 import {
   View,
   Text,
   StyleSheet,
   ActivityIndicator,
   ScrollView,
   Button,
   ImageBackground
 } from "react-native";
 import { SafeAreaView } from "react-native-safe-area-context";
 import { MaterialCommunityIcons, Feather } from "@expo/vector-icons";
import backgroundImage from '../../../assets/images/43_by_rlac12_djdfuqj-pre.jpg'
import gradientImage from '../../../assets/images/gradient-teal.jpeg'

 export default function Dashboard({ navigation }) {
   const [loading, setLoading] = useState(true);
   const stats = [
       {
         title: "Thermostat Status",
         icon: "trending-up",
         iconLib: Feather,
         color: "#16a34a", // green-600
         bgColor: "#bbf7d0", // green-100
       }
   ];
   if (loading) {
     setLoading(false);
     return (
       <View style={styles.loaderContainer}>
         <ActivityIndicator size="large" color="green" />
       </View>
     );
   }

   return (
     <ImageBackground
            source={backgroundImage}
            style={{marginTop: 20, flex: 1}}
            resizeMode="cover"
        >
       <ScrollView contentContainerStyle={styles.container}>
         <View style={styles.button}>
           <Button title="Menu" onPress={() => navigation.navigate("Menu")} />
         </View>
         <View style={styles.heroSection}>
           <ImageBackground
                source={gradientImage}
                resizeMode="cover"
                style={{marginTop: 20, marginBottom: 10, backgroundColor: "green", width: "100%"}}>
                <Text style={styles.title}>Welcome to EcoHome</Text>
           </ImageBackground>
           <View style={styles.quoteBox}>
               <Text style={styles.subtitle}>
                 ~ Sustainable Living Made Simple. ~
               </Text>
           </View>
         </View>

       </ScrollView>

     </ImageBackground>
   );
 }

 const styles = StyleSheet.create({
   loaderContainer: {
     flex: 1,
     justifyContent: "center",
     alignItems: "center",
   },
   quoteBox: {
       backgroundColor: "rgba(255, 255, 255, 0.8)", // semi-transparent white
       paddingHorizontal: 20,
       paddingVertical: 15,
       borderRadius: 12,
       borderWidth: 1,
       borderColor: "#ddd",
       shadowColor: "green",
       shadowOffset: { width: 0, height: 10 },
     },
   container: {
     padding: 24,
   },
   heroSection: {
     marginBottom: 24,
     alignItems: "center",
   },
   title: {
     fontSize: 28,
     fontWeight: "bold",
     color: "black",
     textAlign: "center",
     marginTop: 5,
     marginBottom: 5
   },
   subtitle: {
     fontSize: 16,
     textAlign: "center",
     color: "#555",
     fontWeight: "bold",
     fontStyle: "italic"
   },
   callToAction: {
     marginTop: 40,
     padding: 24,
     backgroundColor: "#eefcf1",
     borderRadius: 12,
   },
   ctaTitle: {
     fontSize: 22,
     fontWeight: "bold",
     marginBottom: 10,
   },
   ctaText: {
     fontSize: 16,
     marginBottom: 16,
   },
   button: {
     marginTop: 24,
   },
 });