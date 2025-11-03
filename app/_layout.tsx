import { Stack } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Image, View } from "react-native";

export default function RootLayout() {
  const [loading, setLoading] = useState(true);

  // Splash visible 2 secondes
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  // Affiche le splash
  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#1E293B",
        }}
      >
        <Image
          source={require("../assets/images/syndic-logo.png")}
          style={{ width: 120, height: 120, marginBottom: 20 }}
          resizeMode="contain"
        />
        <ActivityIndicator size="large" color="#fff" />
      </View>
    );
  }

  // Après 2s → affiche la navigation normale
  return <Stack screenOptions={{ headerShown: false }} />;
}
