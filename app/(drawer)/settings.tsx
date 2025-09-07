import Container from "@/components/Container";
import { useAppTheme } from "@/contexts/ThemeContext";
import React from "react";
import { ScrollView, StyleSheet } from "react-native";
import { Card, RadioButton, Text } from "react-native-paper";

interface ThemeOption {
  value: "light" | "dark" | "system";
  title: string;
  description: string;
  icon: string;
}

const themeOptions: ThemeOption[] = [
  {
    value: "light",
    title: "Light Mode",
    description: "Always use light theme",
    icon: "weather-sunny",
  },
  {
    value: "dark",
    title: "Dark Mode",
    description: "Always use dark theme",
    icon: "weather-night",
  },
  {
    value: "system",
    title: "Follow System",
    description: "Match your device's theme setting",
    icon: "brightness-auto",
  },
];

export default function Settings() {
  const { themeMode, setThemeMode } = useAppTheme();

  function handleThemeChange(value: string) {
    switch (value) {
      case "light":
      case "dark":
      case "system":
        setThemeMode(value);
        break;
      default:
        console.warn(`Unknown theme mode: ${value}`);
    }
  }

  return (
    <Container>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Card>
          <Card.Title title="Appearance" subtitle="Choose how the app looks" />

          <Card.Content>
            <RadioButton.Group onValueChange={handleThemeChange} value={themeMode}>
              {themeOptions.map((option) => (
                <RadioButton.Item label={option.title} value={option.value} key={option.value} />
              ))}
            </RadioButton.Group>
          </Card.Content>
        </Card>

        <Text variant="bodySmall" style={styles.footnote}>
          Your theme preference will be saved for when you reopen the app.
        </Text>
      </ScrollView>
    </Container>
  );
}

const styles = StyleSheet.create({
  footnote: {
    textAlign: "center",
    opacity: 0.6,
    marginTop: 16,
  },
});
