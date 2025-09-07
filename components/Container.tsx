import { useAppTheme } from "@/contexts/ThemeContext";
import React from "react";
import { StyleProp, StyleSheet, ViewStyle } from "react-native";
import { Surface } from "react-native-paper";

interface ContainerProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

export default function Container(props: ContainerProps) {
  const { theme } = useAppTheme();

  return (
    <Surface style={[styles.container, { backgroundColor: theme.colors.background }, props.style]} elevation={0}>
      {props.children}
    </Surface>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
});
