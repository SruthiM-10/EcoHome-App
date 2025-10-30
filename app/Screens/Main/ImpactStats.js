import React from "react";
import { View, Text, StyleSheet, Linking, ImageBackground, TouchableOpacity } from "react-native";
import Thermostat_Status from "./Thermostat/Thermostat_Status.js";
import { MaterialCommunityIcons, Feather } from "@expo/vector-icons";
import gradientImage from '../../../assets/images/gradient-teal.jpeg'

export default function ImpactStats( { stats = []} ) {

  const handlePress = async (url) => {
      if (!url) return console.log("No URL provided");

      try {
        const supported = await Linking.canOpenURL(url);
        if (supported) {
          await Linking.openURL(url);
        } else {
          console.log(`Can't open URL: ${url}`);
        }
      } catch (err) {
        console.log("Error opening URL:", err);
      }
    };

  return (
    <View style={styles.grid}>
      {stats.map((stat) => {
        return (
            <ImageBackground
                key={`${stat["title"]}-${stat["info"]["price"]}`}
                source={gradientImage}
                style={styles.card}
                resizeMode="cover"
                imageStyle={{opacity: 0.8}}>
                <View style={styles.contentWrapper}>
                    <View style={styles.cardHeader}>
                      <TouchableOpacity style={styles.titleWrapper} onPress={() => handlePress(stat["info"]["url"])}>
                           <Text style={styles.cardTitle}>{stat["title"]}</Text>
                      </TouchableOpacity>
                      <Text style={styles.cardCost}> {stat["info"] && stat["info"]["price"]} </Text>
                    </View>
                    <View style={styles.cardContent}>
                      {stat.subtitle && (
                        <Text style={styles.subtitle}>{stat.subtitle}</Text>
                      )}
                      {stat.info && Object.entries(stat["info"]).map(([key, value]) => (
                        <View key={key} style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start"}}>
                           {(value !== "N/A" && key != "url" && key != "seller" && key != "price" && key != "rating") ? (
                             <>
                               <View style={styles.labelColumn}>
                                 <Text style={styles.labelText} > {'\u2022'} {key} </Text>
                               </View>
                               <View style={styles.valueColumn}>
                                 <Text style={styles.valueText}> {value} </Text>
                               </View>
                             </>
                           ) : null}
                        </View>
                      ))}
                    </View>
                </View>
              </ImageBackground>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    // flexDirection: 'row',
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 24,
    gap: 12,
    paddingHorizontal: 12,
  },
  contentWrapper: {
      // This view should take up all available space and have no background
      padding: 16,
      flex: 1,
   },
  card: {
    width: "100%",
    marginBottom: 12,
    borderWidth: 2,
    overflow: "hidden",
  },
  cardHeader: {
    //flex: 1,
    flexDirection: "row",
    position: "relative",
    //alignItems: "center",
    alignItems: "flex-start",
    // marginBottom: 8,
  },
  titleWrapper: {
//    alignItems: "center",
    fontWeight: "bold",
    flexShrink: 1,
    marginRight: 16,
  },
  cardTitle: {
    fontSize: 20,
    //width: "70%",
   // color: "#4b5563",
    marginBottom: 10,
    fontWeight: "bold",
    // marginRight: 16,
    color: 'blue',
    textDecorationLine: 'underline',
  },
  cardCost: {
    fontSize: 20,
    //width: "40%",
    fontWeight: "bold",
    marginBottom: 10,
  },
  iconContainer: {
    padding: 6,
    borderRadius: 8,
  },
  cardContent: {
    // marginTop: 4,
  },
  labelColumn:{
    width: "40%",

  },
  labelText: {
    flexWrap: "wrap",
    fontWeight: "bold"
  },
  valueColumn:{
    width: "65%",
    paddingRight: 1,
    alignItems: "flex-start"
  },
  valueText:{
    flexWrap: "wrap"
  },
  cardValue: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#111827",
  },
  cardTotal: {
    fontSize: 14,
    fontWeight: "normal",
    color: "#6b7280",
  },
  subtitle: {
    fontSize: 12,
    color: "#6b7280",
    marginTop: 4,
  },
});

//              <View
//                style={[
//                  styles.iconContainer,
//                  { backgroundColor: stat.bgColor },
//                ]}
//              >
//                <Icon name={stat.icon} size={16} color={stat.color} />
//              </View>
