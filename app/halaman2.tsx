import { StatusBar, StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.card}>
        <Text style={styles.title}>INI ADALAH HALAMAN 2</Text>
        <Text style={styles.subtitle}>
          Mulai edit file kamu di{" "}
          <Text style={styles.highlight}>app/index.tsx</Text>
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0d0d0d",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  card: {
    backgroundColor: "#1a1a1a",
    padding: 24,
    borderRadius: 20,
    width: "100%",
    shadowColor: "#000",
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 8,
  },

  title: {
    color: "#ffffff",
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 10,
  },

  subtitle: {
    color: "#b3b3b3",
    fontSize: 14,
    lineHeight: 20,
  },

  highlight: {
    color: "#4da6ff",
    fontWeight: "600",
  },
});