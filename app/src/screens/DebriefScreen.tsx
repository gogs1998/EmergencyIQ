import { Pressable, ScrollView, StyleSheet, Text } from "react-native";
import type { EventSession } from "@emergencyiq/engine";
import { colors, space, type } from "../theme";

type Props = {
  session: EventSession;
  onHome: () => void;
};

export function DebriefScreen(props: Props) {
  const snap = props.session.snapshot();

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.title} accessibilityRole="header">
        Debrief
      </Text>
      <Text style={styles.body}>
        Timestamped log for significant event analysis and restocking. Export
        is not wired yet. Nothing here identifies a patient.
      </Text>
      {snap.log.map((entry, i) => (
        <Text key={`${entry.at}-${i}`} style={styles.row}>
          {new Date(entry.at).toISOString()} · {entry.type}
          {entry.command ? ` · ${entry.command}` : ""}
          {entry.nodeId ? ` · ${entry.nodeId}` : ""}
        </Text>
      ))}
      <Pressable
        onPress={props.onHome}
        style={styles.btn}
        accessibilityRole="button"
        accessibilityLabel="Back to home"
      >
        <Text style={styles.btnText}>Home</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { padding: space.l, gap: space.s, paddingBottom: space.xl * 2 },
  title: { color: colors.text, fontSize: type.title, fontWeight: "700" },
  body: { color: colors.muted, fontSize: 18, marginBottom: space.m },
  row: { color: colors.text, fontSize: 16 },
  btn: {
    minHeight: 64,
    marginTop: space.m,
    backgroundColor: colors.card,
    borderRadius: 10,
    justifyContent: "center",
    padding: space.m,
  },
  btnText: { color: colors.text, fontSize: type.button, fontWeight: "700" },
});
