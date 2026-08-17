import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import type { Module } from "@emergencyiq/engine";
import { colors, space, type } from "../theme";

type Props = {
  modules: Module[];
  onStart: (id: string) => void;
  onHome: () => void;
};

export function TrainingListScreen(props: Props) {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.banner} accessibilityRole="alert">
        <Text style={styles.bannerText}>TRAINING</Text>
      </View>
      <Text style={styles.title} accessibilityRole="header">
        Training drills
      </Text>
      <Text style={styles.body}>
        Same modules as live, with a training prefix. This development build
        can open unreviewed stubs. A release build will not.
      </Text>
      {props.modules.map((mod) => (
        <Pressable
          key={mod.id}
          onPress={() => props.onStart(mod.id)}
          style={styles.btn}
          accessibilityRole="button"
          accessibilityLabel={`Train ${mod.title}`}
        >
          <Text style={styles.btnText}>{mod.title}</Text>
        </Pressable>
      ))}
      <Pressable
        onPress={props.onHome}
        style={styles.home}
        accessibilityRole="button"
        accessibilityLabel="Back to home"
      >
        <Text style={styles.homeText}>Home</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { padding: space.l, gap: space.m, paddingBottom: space.xl * 2 },
  banner: {
    backgroundColor: colors.training,
    padding: space.s,
    borderRadius: 8,
  },
  bannerText: {
    color: colors.bg,
    fontSize: type.button,
    fontWeight: "800",
    textAlign: "center",
  },
  title: { color: colors.text, fontSize: type.title, fontWeight: "700" },
  body: { color: colors.muted, fontSize: 18, lineHeight: 26 },
  btn: {
    minHeight: 72,
    backgroundColor: colors.card,
    borderRadius: 10,
    padding: space.m,
    justifyContent: "center",
  },
  btnText: { color: colors.text, fontSize: type.button, fontWeight: "700" },
  home: {
    minHeight: 64,
    backgroundColor: colors.surface,
    borderRadius: 10,
    padding: space.m,
    justifyContent: "center",
  },
  homeText: { color: colors.text, fontSize: type.button, fontWeight: "700" },
});
