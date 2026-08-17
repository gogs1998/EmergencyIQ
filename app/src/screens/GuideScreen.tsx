import { Pressable, StyleSheet, Text, View } from "react-native";
import type { Command, EventSession } from "@emergencyiq/engine";
import { colors, space, type } from "../theme";

type Props = {
  session: EventSession;
  onCommand: (command: Command) => void;
};

const COMMANDS: Array<{ command: Command; label: string }> = [
  { command: "done", label: "Done / next" },
  { command: "no", label: "No / no response" },
  { command: "repeat", label: "Repeat" },
  { command: "back", label: "Back" },
  { command: "mark_999", label: "999 called" },
  { command: "stop", label: "Stop / end" },
];

export function GuideScreen(props: Props) {
  const snap = props.session.snapshot();
  const node = props.session.currentNode();
  const training = snap.mode === "training";

  return (
    <View style={styles.screen}>
      {training ? (
        <View style={styles.training} accessibilityRole="alert">
          <Text style={styles.trainingText}>TRAINING</Text>
        </View>
      ) : null}
      <Text style={styles.meta}>
        {props.session.module.title}
        {snap.marked999 ? " · 999 marked called" : ""}
      </Text>
      <Text style={styles.step} accessibilityRole="header">
        {props.session.displayText() || "(no display text)"}
      </Text>
      {snap.error ? (
        <Text style={styles.error} accessibilityRole="alert">
          {snap.error.message}
        </Text>
      ) : null}
      {snap.activeTimer ? (
        <Text style={styles.timer}>
          Timer running from content ({snap.activeTimer.timerId})
        </Text>
      ) : null}
      <Text style={styles.hint}>
        Voice is not wired in this slice. Buttons match the command vocabulary.
        If a next step is missing, the engine stops rather than inventing one.
      </Text>
      <View style={styles.grid}>
        {COMMANDS.map((item) => (
          <Pressable
            key={item.command}
            onPress={() => props.onCommand(item.command)}
            style={styles.btn}
            accessibilityRole="button"
            accessibilityLabel={item.label}
          >
            <Text style={styles.btnText}>{item.label}</Text>
          </Pressable>
        ))}
      </View>
      {node ? (
        <Text style={styles.node}>
          Node {node.id} · {node.type}
        </Text>
      ) : null}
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
    backgroundColor: colors.training,
    padding: space.s,
    borderRadius: 8,
  },
  trainingText: {
    color: colors.bg,
    fontSize: type.button,
    fontWeight: "800",
    textAlign: "center",
  },
  meta: { color: colors.muted, fontSize: 16 },
  step: { color: colors.text, fontSize: type.step, fontWeight: "700" },
  error: { color: colors.danger, fontSize: type.body },
  timer: { color: colors.accent, fontSize: type.body },
  hint: { color: colors.muted, fontSize: 16 },
  grid: { gap: space.s },
  btn: {
    minHeight: 64,
    backgroundColor: colors.card,
    borderRadius: 10,
    justifyContent: "center",
    paddingHorizontal: space.m,
  },
  btnText: { color: colors.text, fontSize: type.button, fontWeight: "700" },
  node: { color: colors.muted, fontSize: 14 },
});
