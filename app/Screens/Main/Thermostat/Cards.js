import React from 'react';
import { useState, useEffect, useContext } from 'react';
import { View, Text, StyleSheet, ImageBackground } from 'react-native';
import Thermostat_Status from './Thermostat_Status';
import User_Input from './User_Input'
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import gradientImage from '../../../../assets/images/gradient-teal.jpeg'
import { UserDataContext } from "../../../../components/UserDataContext";

const BACKEND_URL = "https://app.sustainable-house.com";

 export default function Cards() {
  const { userId, energySaved, costSaved } = useContext(UserDataContext);

  const [statuses, setStatuses] = useState(() => {

    const safeEnergy = energySaved || '';
    const safeCost = costSaved || '';

    const initialEnergy = safeEnergy.includes('~')
        ? `${safeEnergy} kWh`
        : `${parseFloat(safeEnergy || 0).toFixed(2)} kWh`;

    const initialCost = safeCost.includes('~')
        ? `$${safeCost}`
        : `$${parseFloat(safeCost || 0).toFixed(2)}`;

    return {
      thermostat: 'Loading...',
      energy: initialEnergy,
      cost: initialCost,
      co2: 'Loading...',
    };
  });

  useEffect(() => {
    const isEnergyValid = (energySaved !== undefined && energySaved !== null);
    const isCostValid = (costSaved !== undefined && costSaved !== null);

    if (isEnergyValid || isCostValid) {
      setStatuses((prev) => {

        let newEnergyValue = prev.energy;
        let newCostValue = prev.cost;

        if (isEnergyValid) {
            if (String(energySaved).includes('~')) {
                newEnergyValue = `${energySaved} kWh`;
            } else {
                newEnergyValue = `${parseFloat(energySaved).toFixed(2)} kWh`;
            }
        }

        if (isCostValid) {
            if (String(costSaved).includes('~')) {
                newCostValue = `$${costSaved}`;
            } else {
                newCostValue = `$${parseFloat(costSaved).toFixed(2)}`;
            }
        }

        return {
          ...prev,
          energy: newEnergyValue,
          cost: newCostValue,
        };
      });
    }
  }, [energySaved, costSaved]);

  const stats = [
        {
        title: 'User Input',
        icon: 'trending-up',
        iconLib: Feather,
        customComponent: User_Input,
    },
    {
        title: 'Thermostat Status',
        icon: 'trending-up',
        iconLib: Feather,
        customComponent: Thermostat_Status,
    },
    {
      title: 'Energy Savings',
      icon: 'trending-up',
      iconLib: Feather,
      color: '#16a34a', // green-600
      bgColor: '#bbf7d0', // green-100
      value: statuses.energy
    },
    {
      title: 'Cost Savings',
      icon: 'trending-up',
      iconLib: Feather,
      value: statuses.cost
    }
  ];
    return (
      <View style={styles.grid}>
        {stats.map((stat) => {
          const Icon = stat.iconLib;
          const CardContent = stat.customComponent;

          return (
            <ImageBackground
                            key= {stat.title}
                            source={gradientImage}
                            style={styles.card}
                            resizeMode="cover"
                            imageStyle={{opacity: 0.8}}>
              <View style={{padding: 16}}>
                  <View style={styles.cardHeader}>
                      <Text style={styles.cardTitle}>{stat.title} </Text>
                  </View>
                  <View style={styles.cardContent}>
                      {stat.subtitle && <Text style={styles.subtitle}>{stat.subtitle}</Text>}
                    {CardContent ? (
                      <CardContent />
                    ) : (
                      <Text style={styles.cardValue}>{stat.value}</Text>
                      )}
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
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 24,
    gap: 12,
    paddingHorizontal: 12
  },
  card: {
    width: '100%',
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    elevation: 3,
  },
  cardHeader: {
    flex: 1,
    flexDirection: 'row',
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
   // marginBottom: 8,
  },
  titleWrapper: {
    flex: 1,
    alignItems: 'center'
  },
  cardTitle: {
    fontSize: 24,
    color: '#4b5563',
  },
  iconContainer: {
    padding: 6,
    borderRadius: 8,
  },
  cardContent: {
   // marginTop: 4,
  },
  cardValue: {
    fontSize: 20,
    fontWeight: 'bold',
    justifyContent: 'center',
    color: '#111827',
  },
  cardTotal: {
    fontSize: 14,
    fontWeight: 'normal',
    color: '#6b7280',
  },
  subtitle: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 4,
  },
});
