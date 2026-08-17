import { Pressable, StyleSheet, Text, View } from "react-native";
import type { EventSession } from "@emergencyiq/engine";
import { colors, space, type } from "../theme";

type Props = {
  session: EventSession;
  accessNotes: string;
  onDone: () => void;
};

export function HandoverScreen(props: Props) {
  const snap = props.session.snapshot();
  const started = new Date(snap.startedAt).toISOString();

  return (
    <View style={styles.screen}>
      {snap.mode === "training" ? (
        <Text style={styles.training}>TRAINING</Text>
      ) : null}
      <Text style={styles.title} accessibilityRole="header">
        Handover
      </Text>
      <Text style={styles.body}>{props.session.displayText()}</Text>
      <Text style={styles.field}>Module: {props.session.module.id}</Text>
      <Text style={styles.field}>Started: {started}</Text>
      <Text style={styles.field}>
        999 marked called: {snap.marked999 ? "yes" : "no"}
      </Text>
      <Text style={styles.field}>
        Actions logged: {snap.log.filter((e) => e.type === "command").length}
      </Text>
      <Text style={styles.field}>
        Practice access notes: {props.accessNotes || "(none set)"}
      </Text>
      <Text style={styles.hint}>
        No patient name, date of birth, or CHI number is stored.
      </Text>
      <Pressable
        onPress={props.onDone}
        style={styles.btn}
        accessibilityRole="button"
        accessibilityLabel="Finish handover"
      >
        <Text style={styles.btnText}>Done — debrief</Text>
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
  training: {
    color: colors.bg,
    backgroundColor: colors.training,
    fontSize: type.button,
    fontWeight: "800",
    textAlign: "center",
    padding: space.s,
  },
  title: { color: colors.text, fontSize: type.title, fontWeight: "700" },
  body: { color: colors.text, fontSize: type.body },
  field: { color: colors.muted, fontSize: 18 },
  hint: { color: colors.muted, fontSize: 16 },
  btn: {
    minHeight: 64,
    backgroundColor: colors.ok,
    borderRadius: 10,
    justifyContent: "center",
    padding: space.m,
  },
  btnText: { color: colors.bg, fontSize: type.button, fontWeight: "700" },
});
