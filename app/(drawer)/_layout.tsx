import { ThemeProvider, useAppTheme } from "@/contexts/ThemeContext";
import { Ionicons } from "@expo/vector-icons";
import { Drawer } from "expo-router/drawer";
import { StatusBar } from "expo-status-bar";
import React from "react";
import { StyleSheet, View } from "react-native";
import { ActivityIndicator, PaperProvider, Surface } from "react-native-paper";

function DrawerContent() {
  const { theme, isDark, isLoading } = useAppTheme();

  if (isLoading) {
    return (
      <Surface style={[styles.loaderContainer, { backgroundColor: theme.colors.background }]} elevation={0}>
        <ActivityIndicator animating={true} size="large" style={styles.loader} />
      </Surface>
    );
  }

  return (
    <PaperProvider theme={theme}>
      <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
        <StatusBar style={isDark ? "light" : "dark"} />
        <Drawer
          screenOptions={{
            drawerStyle: {
              backgroundColor: theme.colors.surface,
            },
            headerStyle: {
              backgroundColor: theme.colors.surface,
            },
            headerTintColor: theme.colors.onSurface,
            drawerActiveTintColor: theme.colors.primary,
            drawerInactiveTintColor: theme.colors.onSurfaceVariant,
          }}
        >
          <Drawer.Screen
            name="(tabs)"
            options={{
              drawerLabel: "Home",
              title: "Home",
              drawerIcon: ({ color }) => <Ionicons name="home" size={24} color={color} />,
            }}
          />
          <Drawer.Screen
            name="settings"
            options={{
              drawerLabel: "Settings",
              title: "Settings",
              drawerIcon: ({ color }) => <Ionicons name="settings" size={24} color={color} />,
            }}
          />
        </Drawer>
      </View>
    </PaperProvider>
  );
}

export default function DrawerLayout() {
  return (
    <ThemeProvider>
      <DrawerContent />
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  loaderContainer: {
    flex: 1,
    padding: 16,
  },
  loader: {
    flex: 1,
    justifyContent: "center",
  },
});
