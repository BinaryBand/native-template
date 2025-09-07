import Container from "@/components/Container";
import React from "react";
import { StyleSheet } from "react-native";
import { Text } from "react-native-paper";

export default function HomeScreen() {
  return (
    <Container>
      <Text variant="headlineMedium" style={styles.title}>
        Welcome Home
      </Text>
      <Text variant="bodyLarge">This is the home screen</Text>
    </Container>
  );
}

const styles = StyleSheet.create({
  title: {
    marginBottom: 10,
  },
});
