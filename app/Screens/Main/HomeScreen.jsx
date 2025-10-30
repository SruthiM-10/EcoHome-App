// HomeScreen.jsx
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  Pressable,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { showPopup1, hidePopup1 } from "../../../components/Toolkit/Actions";
export default function HomeScreen() {
  const dispatch = useDispatch();
  const isPopUp1Visible = useSelector((state) => state.isPopUp1Visible);

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.triggerBtn}
        onPress={() => dispatch(showPopup1())}
        activeOpacity={0.9}
      >
        <Text style={styles.triggerText}>Open Modal</Text>
      </TouchableOpacity>

      <Modal
        visible={isPopUp1Visible}
        transparent
        animationType="fade"
        onRequestClose={() => dispatch(hidePopup1())}
        statusBarTranslucent={true}
      >
        {/* Backdrop */}
        <Pressable
          style={styles.backdrop}
          onPress={() => dispatch(hidePopup1())}
        />

        {/* Card */}
        <View style={styles.centerWrap} pointerEvents="box-none">
          <View style={styles.card}>
            <Text style={styles.title}>EcoHome</Text>
            <Text style={styles.subtitle}>
              This modal is controlled by Redux state.
            </Text>

            <View style={{ height: 12 }} />

            <TouchableOpacity
              style={styles.primaryBtn}
              onPress={() => dispatch(hidePopup1())}
              activeOpacity={0.9}
            >
              <Text style={styles.primaryText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

/* --------- styles --------- */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f6f7fb",
  },

  triggerBtn: {
    backgroundColor: "#111827",
    paddingVertical: 14,
    paddingHorizontal: 22,
    borderRadius: 14,
  },
  triggerText: { color: "#fff", fontWeight: "700", fontSize: 16 },

  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  centerWrap: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    width: "86%",
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 18,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  title: { fontSize: 18, fontWeight: "700", color: "#0f172a" },
  subtitle: { marginTop: 6, color: "#6b7280", fontSize: 14 },

  primaryBtn: {
    backgroundColor: "#2563EB",
    borderRadius: 12,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
  },
  primaryText: { color: "#fff", fontWeight: "700", fontSize: 16 },
});
