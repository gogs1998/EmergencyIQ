import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import type { Module } from "@emergencyiq/engine";
import { pack } from "../pack";
import { colors, space, type } from "../theme";

type Props = {
  modules: Module[];
  onLive: (id: string) => void;
  onTraining: () => void;
  onReference: () => void;
  onKit: () => void;
  onProfile: () => void;
};

export function HomeScreen(props: Props) {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.title} accessibilityRole="header">
        EmergencyIQ
      </Text>
      <Text style={styles.pack}>
        Content pack {pack.packVersion} · unreviewed stubs
      </Text>
      <View style={styles.banner} accessibilityRole="alert">
        <Text style={styles.bannerText}>
          Check the speaker is on. Do not leave this device silent or routed to
          a headset.
        </Text>
      </View>
      <Text style={styles.legal}>
        Supports trained staff. Does not replace current certification. Does
        not dial 999.
      </Text>
      <Text style={styles.section}>Live emergency</Text>
      <View style={styles.grid}>
        {props.modules.map((mod) => (
          <Pressable
            key={mod.id}
            onPress={() => props.onLive(mod.id)}
            style={styles.liveBtn}
            accessibilityRole="button"
            accessibilityLabel={`Start live ${mod.title}`}
          >
            <Text style={styles.liveBtnText}>{mod.title}</Text>
          </Pressable>
        ))}
      </View>
      <Text style={styles.section}>Practice</Text>
      <Pressable
        onPress={props.onTraining}
        style={styles.secondary}
        accessibilityRole="button"
        accessibilityLabel="Training mode"
      >
        <Text style={styles.secondaryText}>Training</Text>
      </Pressable>
      <Pressable
        onPress={props.onReference}
        style={styles.secondary}
        accessibilityRole="button"
        accessibilityLabel="Reference mode"
      >
        <Text style={styles.secondaryText}>Reference</Text>
      </Pressable>
      <Pressable
        onPress={props.onKit}
        style={styles.secondary}
        accessibilityRole="button"
        accessibilityLabel="Kit register"
      >
        <Text style={styles.secondaryText}>Kit register</Text>
      </Pressable>
      <Pressable
        onPress={props.onProfile}
        style={styles.secondary}
        accessibilityRole="button"
        accessibilityLabel="Practice profile"
      >
        <Text style={styles.secondaryText}>Practice profile</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { padding: space.l, paddingBottom: space.xl * 2, gap: space.m },
  title: { color: colors.text, fontSize: type.title, fontWeight: "700" },
  pack: { color: colors.muted, fontSize: 16 },
  banner: {
    backgroundColor: colors.accent,
    padding: space.m,
    borderRadius: 8,
  },
  bannerText: { color: colors.bg, fontSize: type.body, fontWeight: "700" },
  legal: { color: colors.muted, fontSize: 16 },
  section: {
    color: colors.text,
    fontSize: 18,
    fontWeight: "700",
    marginTop: space.s,
  },
  grid: { gap: space.s },
  liveBtn: {
    minHeight: 72,
    backgroundColor: colors.live,
    borderRadius: 10,
    padding: space.m,
    justifyContent: "center",
  },
  liveBtnText: {
    color: colors.text,
    fontSize: type.button,
    fontWeight: "700",
  },
  secondary: {
    minHeight: 64,
    backgroundColor: colors.card,
    borderRadius: 10,
    padding: space.m,
    justifyContent: "center",
  },
  secondaryText: { color: colors.text, fontSize: type.button, fontWeight: "600" },
});
