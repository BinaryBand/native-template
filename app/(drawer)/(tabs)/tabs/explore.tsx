import Container from "@/components/Container";
import React from "react";
import { StyleSheet } from "react-native";
import { Text } from "react-native-paper";

export default function ExploreScreen() {
  return (
    <Container>
      <Text variant="headlineMedium" style={styles.title}>
        Discover & Explore
      </Text>
      <Text variant="bodyLarge">Find new features and content here</Text>
    </Container>
  );
}

const styles = StyleSheet.create({
  title: {
    marginBottom: 10,
  },
});
