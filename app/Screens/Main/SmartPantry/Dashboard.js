import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Linking,
  TouchableOpacity,
  FlatList,
  Image,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Alert,
} from "react-native";

const BACKEND_URL = "https://app.sustainable-house.com"; // Your API endpoint

export default function SmartPantryDashboard() {
  const [ingredients, setIngredients] = useState("");
  const [restrictions, setRestrictions] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [expandedIds, setExpandedIds] = useState(new Set());

  const fetchRecipes = async () => {
    if (!ingredients) {
      Alert.alert("Please enter ingredients!");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch(`${BACKEND_URL}/pantry/recipes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ingredients: ingredients.split(",").map((i) => i.trim()),
          restrictions: restrictions.split(",").map((r) => r.trim()),
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Failed to fetch recipes");

      setRecipes(Array.isArray(data) ? data : data.recipes || []);
    } catch (err) {
      Alert.alert("Error", err.message);
    } finally {
      setLoading(false);
    }
  };

  const toggleInstructions = (index) => {
    const newSet = new Set(expandedIds);
    if (newSet.has(index)) newSet.delete(index);
    else newSet.add(index);
    setExpandedIds(newSet);
  };

  const renderRecipe = ({ item, index }) => (
    <View style={styles.recipeCard}>
      {/* Image & Title */}
      {item.image && <Image source={{ uri: item.image }} style={styles.recipeImage} />}
      <Text style={styles.recipeTitle}>{item.title}</Text>

      {/* Nutrients */}
      {item.nutrients && (
        <Text style={styles.recipeNutrients}>
          Calories: {item.nutrients.calories ?? "N/A"} | Protein: {item.nutrients.protein ?? "N/A"}g
        </Text>
      )}

      {/* Recipe link */}
      {item.url && (
        <TouchableOpacity
          style={{ marginTop: 4 }}
          onPress={() => Linking.openURL(item.url)}
        >
          <Text style={{ color: "#1e90ff" }}>View full recipe</Text>
        </TouchableOpacity>
      )}

      {/* Instructions toggle */}
      {item.instructions.length > 0 && (
        <TouchableOpacity
          style={{ marginTop: 4 }}
          onPress={() => toggleInstructions(index)}
        >
          <Text style={styles.expandHint}>
            {expandedIds.has(index) ? "Hide instructions" : "Show instructions"}
          </Text>
        </TouchableOpacity>
      )}

      {/* Instructions */}
      {expandedIds.has(index) && item.instructions.length > 0 && (
        <View style={{ marginTop: 8 }}>
          {item.instructions.map((step, i) => (
            <Text key={i} style={styles.recipeInstructions}>
              {i + 1}. {step}
            </Text>
          ))}
        </View>
      )}
    </View>
  );


  return (
    <FlatList
      data={recipes}
      renderItem={renderRecipe}
      keyExtractor={(item, idx) => idx.toString()}
      contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
      ListHeaderComponent={
        <View>
          <Text style={styles.heading}>SmartPantry</Text>

          <Text style={styles.label}>Available Vegetables (comma separated)</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., carrots, spinach, broccoli"
            value={ingredients}
            onChangeText={setIngredients}
          />

          <Text style={styles.label}>Dietary Restrictions (comma separated)</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., vegan, gluten-free, nut-free"
            value={restrictions}
            onChangeText={setRestrictions}
          />

          <TouchableOpacity style={[styles.button, { marginBottom: 16 }]} onPress={fetchRecipes}>
            {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Get Recipes</Text>}
          </TouchableOpacity>
        </View>
      }
    />
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingBottom: 50,
    backgroundColor: "#f4f4f4",
  },
  heading: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 16,
    textAlign: "center",
  },
  label: {
    fontSize: 16,
    marginTop: 12,
    marginBottom: 4,
  },
  input: {
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  button: {
    marginTop: 20,
    backgroundColor: "#fa8939",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
  recipeCard: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 12,
    marginVertical: 8,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 3 },
  },
  recipeImage: {
    width: "100%",
    height: 180,
    borderRadius: 10,
    marginBottom: 8,
  },
  recipeTitle: {
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
  },
  recipeNutrients: {
    fontSize: 14,
    color: "#666",
    marginTop: 4,
  },
});
