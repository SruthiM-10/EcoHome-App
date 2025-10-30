import React, { useState, useEffect, useContext } from "react";
import { View, StyleSheet, Button, Text, TextInput } from "react-native";
import { UserDataContext } from "../../../../components/UserDataContext";

export default function User_Input() {
  const [answer, setAnswer] = useState(null);
  const [numberInput, setNumberInput] = useState(0);
  const { setOverrideTrigger, setTimeAway, setThermostatStatus } =
    useContext(UserDataContext);

  const resetState = () => {
    setAnswer(null);
    setNumberInput(0);
  };

  const updateData = async () => {
    setTimeAway(numberInput);
    setThermostatStatus(answer);
    setOverrideTrigger(true);
    resetState();
  };

    useEffect(() => {
        const handleUpdate = () => {
            // For the 'No' path, timeAway will be 0, and thermostatStatus will be false.
            // We only proceed if answer is definitively false (which means the user clicked 'No')
            setTimeAway(0);
            setThermostatStatus(false);
            setOverrideTrigger(true);
            resetState(); // Reset UI state right away
        }

        if (answer === false) {
          handleUpdate();
        }
      }, [answer, setTimeAway, setThermostatStatus, setOverrideTrigger]);

  return (
    <View style={styles.container}>
      {answer == null && (
        <>
          <Text style={styles.promptText}>
            {" "}
            Is the home going to be empty?{" "}
          </Text>
          <View style={styles.buttonContainer}>
            <Button title="Yes" onPress={() => setAnswer(true)} />
            <Button title="No" onPress={() => setAnswer(false)} />
          </View>
        </>
      )}

      {answer == true && (
        <>
          <Text style={styles.promptText}>
            Please enter the length of time (hours) you will be gone:{" "}
          </Text>
          <TextInput
            style={styles.textInput}
            value={numberInput}
            onChangeText={(text) => {
              setNumberInput(text);
            }}
            keyboardType="numeric"
            onSubmitEditing={updateData}
          />
        </>
      )}

      {answer == false && <Text>Okay!</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    alignItems: "center",
  },
  promptText: {
    marginBottom: 10,
  },
  textInput: {
    height: 40,
    width: 100,
    borderColor: "gray",
    borderWidth: 1,
    paddingHorizontal: 8,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "40%",
  },
});
