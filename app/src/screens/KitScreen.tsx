import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { colors, space, type } from "../theme";

type Props = {
  owner: string;
  deputy: string;
  onOwner: (value: string) => void;
  onDeputy: (value: string) => void;
  onHome: () => void;
};

export function KitScreen(props: Props) {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.title} accessibilityRole="header">
        Kit register
      </Text>
      <Text style={styles.body}>
        Named owner and deputy match the SDCEP general-requirements page.
        Drug and equipment items, and any numeric check thresholds, stay
        empty until those documents are transcribed into content files.
      </Text>
      <Text style={styles.label}>Kit owner</Text>
      <TextInput
        value={props.owner}
        onChangeText={props.onOwner}
        style={styles.input}
        accessibilityLabel="Kit owner"
        placeholder="Name or role"
        placeholderTextColor={colors.muted}
      />
      <Text style={styles.label}>Deputy</Text>
      <TextInput
        value={props.deputy}
        onChangeText={props.onDeputy}
        style={styles.input}
        accessibilityLabel="Kit deputy"
        placeholder="Name or role"
        placeholderTextColor={colors.muted}
      />
      <View style={styles.empty}>
        <Text style={styles.emptyText}>Item catalogue: empty</Text>
        <Text style={styles.emptyText}>Weekly check log: empty</Text>
      </View>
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
  content: { padding: space.l, gap: space.m },
  title: { color: colors.text, fontSize: type.title, fontWeight: "700" },
  body: { color: colors.muted, fontSize: 18, lineHeight: 26 },
  label: { color: colors.text, fontSize: 18, fontWeight: "700" },
  input: {
    minHeight: 56,
    borderColor: colors.muted,
    borderWidth: 2,
    borderRadius: 8,
    color: colors.text,
    fontSize: type.body,
    paddingHorizontal: space.m,
  },
  empty: {
    backgroundColor: colors.card,
    padding: space.m,
    borderRadius: 8,
    gap: space.s,
  },
  emptyText: { color: colors.muted, fontSize: 18 },
  btn: {
    minHeight: 64,
    backgroundColor: colors.card,
    borderRadius: 10,
    justifyContent: "center",
    padding: space.m,
  },
  btnText: { color: colors.text, fontSize: type.button, fontWeight: "700" },
});
