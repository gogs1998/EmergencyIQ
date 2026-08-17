import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import type { Module } from "@emergencyiq/engine";
import { colors, space, type } from "../theme";

type ListProps = {
  modules: Module[];
  onOpen: (id: string) => void;
  onHome: () => void;
};

export function ReferenceListScreen(props: ListProps) {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.title} accessibilityRole="header">
        Reference
      </Text>
      <Text style={styles.body}>
        Browse module metadata. This is not a live emergency.
      </Text>
      {props.modules.map((mod) => (
        <Pressable
          key={mod.id}
          onPress={() => props.onOpen(mod.id)}
          style={styles.btn}
          accessibilityRole="button"
          accessibilityLabel={`Reference ${mod.title}`}
        >
          <Text style={styles.btnText}>{mod.title}</Text>
          <Text style={styles.meta}>
            {mod.review.status} · {mod.scope}
          </Text>
        </Pressable>
      ))}
      <Pressable
        onPress={props.onHome}
        style={styles.home}
        accessibilityRole="button"
        accessibilityLabel="Back to home"
      >
        <Text style={styles.btnText}>Home</Text>
      </Pressable>
    </ScrollView>
  );
}

type DetailProps = {
  module: Module;
  onBack: () => void;
};

export function ReferenceDetailScreen(props: DetailProps) {
  const mod = props.module;
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.title} accessibilityRole="header">
        {mod.title}
      </Text>
      <Row label="Review" value={mod.review.status} />
      <Row label="Scope" value={mod.scope} />
      <Row label="Index" value={mod.index.document || "(none)"} />
      <Row
        label="Transcription source"
        value={mod.source.document || "(not opened yet)"}
      />
      <Text style={styles.body}>
        Algorithm text is TODO(clinical) until a human transcribes it from a
        document they have opened.
      </Text>
      <Pressable
        onPress={props.onBack}
        style={styles.home}
        accessibilityRole="button"
        accessibilityLabel="Back to reference list"
      >
        <Text style={styles.btnText}>Back</Text>
      </Pressable>
    </ScrollView>
  );
}

function Row(props: { label: string; value: string }) {
  return (
    <View>
      <Text style={styles.label}>{props.label}</Text>
      <Text style={styles.value}>{props.value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { padding: space.l, gap: space.m, paddingBottom: space.xl * 2 },
  title: { color: colors.text, fontSize: type.title, fontWeight: "700" },
  body: { color: colors.muted, fontSize: 18, lineHeight: 26 },
  btn: {
    minHeight: 72,
    backgroundColor: colors.card,
    borderRadius: 10,
    padding: space.m,
    justifyContent: "center",
  },
  home: {
    minHeight: 64,
    backgroundColor: colors.surface,
    borderRadius: 10,
    padding: space.m,
    justifyContent: "center",
  },
  btnText: { color: colors.text, fontSize: type.button, fontWeight: "700" },
  meta: { color: colors.muted, fontSize: 16, marginTop: 4 },
  label: { color: colors.muted, fontSize: 16 },
  value: { color: colors.text, fontSize: type.body },
});
