import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const UserDataContext = createContext();

export const UserDataProvider = ({ children }) => {
/*
const [userData, setUserData] = useState({
  thermostatTrigger: false,
  thermostatStatus: null,
  expoPushToken: '',
  timeAway: null,
  IPv4: 'http://192.168.86.73:8000',
});

*/
  const [overrideTrigger, setOverrideTrigger] = useState(false);
  const [thermostatStatus, setThermostatStatus] = useState(null);
  const [timeAway, setTimeAway] = useState(null);


  const [IPv4, setIPv4] = useState('https://app.sustainable-house.com')
  const [expoPushToken, setExpoPushToken] = useState('');
  const [userId, setUserId] = useState(null);
  const [sessionToken, setSessionToken] = useState(null);

  const [energySaved, setEnergySaved] = useState('~5.00');
  const [costSaved, setCostSaved] = useState('~1.00');

  return (
    <UserDataContext.Provider value={{ overrideTrigger, setOverrideTrigger,
                                      timeAway, setTimeAway, 
                                      IPv4, setIPv4, 
                                      thermostatStatus, setThermostatStatus,
                                      expoPushToken, setExpoPushToken,
                                      userId, setUserId,
                                      sessionToken, setSessionToken,
                                      energySaved, setEnergySaved,
                                      costSaved, setCostSaved
                                    }}>
      {children}
    </UserDataContext.Provider>
  );
  
};
