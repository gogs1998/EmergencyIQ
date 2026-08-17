import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors, space, type } from "../theme";

type Props = {
  title: string;
  reason: string;
  onHome: () => void;
  onTraining?: () => void;
};

export function BlockedScreen(props: Props) {
  return (
    <View style={styles.screen}>
      <Text style={styles.title} accessibilityRole="header">
        Live emergency not started
      </Text>
      <Text style={styles.module}>{props.title}</Text>
      <Text style={styles.reason}>{props.reason}</Text>
      <Text style={styles.body}>
        Clinical content is unreviewed. The engine will not invent steps or
        doses. Use training only in this development build, or the on-screen
        algorithm once a clinician has signed the module off.
      </Text>
      {props.onTraining ? (
        <Pressable
          onPress={props.onTraining}
          style={styles.secondary}
          accessibilityRole="button"
          accessibilityLabel="Open this module in training"
        >
          <Text style={styles.btnText}>Open in training</Text>
        </Pressable>
      ) : null}
      <Pressable
        onPress={props.onHome}
        style={styles.home}
        accessibilityRole="button"
        accessibilityLabel="Back to home"
      >
        <Text style={styles.homeText}>Home</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.bg,
    padding: space.l,
    gap: space.m,
  },
  title: { color: colors.text, fontSize: type.title, fontWeight: "700" },
  module: { color: colors.accent, fontSize: type.body, fontWeight: "700" },
  reason: { color: colors.danger, fontSize: type.body },
  body: { color: colors.muted, fontSize: 18, lineHeight: 26 },
  secondary: {
    minHeight: 64,
    backgroundColor: colors.training,
    borderRadius: 10,
    justifyContent: "center",
    padding: space.m,
  },
  home: {
    minHeight: 64,
    backgroundColor: colors.card,
    borderRadius: 10,
    justifyContent: "center",
    padding: space.m,
  },
  btnText: { color: colors.bg, fontSize: type.button, fontWeight: "700" },
  homeText: { color: colors.text, fontSize: type.button, fontWeight: "700" },
});
