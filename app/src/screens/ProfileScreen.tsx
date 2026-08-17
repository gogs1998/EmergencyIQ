import { Pressable, ScrollView, StyleSheet, Text, TextInput } from "react-native";
import { colors, space, type } from "../theme";

export type PracticeProfile = {
  accessNotes: string;
  doorNotes: string;
  aedNotes: string;
  roles: string;
};

type Props = {
  profile: PracticeProfile;
  onChange: (profile: PracticeProfile) => void;
  onHome: () => void;
};

export function ProfileScreen(props: Props) {
  const set = (key: keyof PracticeProfile, value: string) => {
    props.onChange({ ...props.profile, [key]: value });
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.title} accessibilityRole="header">
        Practice profile
      </Text>
      <Text style={styles.body}>
        Access notes for the person who calls 999. No patient-identifiable
        fields.
      </Text>
      <Text style={styles.label}>Where the ambulance should come</Text>
      <TextInput
        value={props.profile.accessNotes}
        onChangeText={(value) => set("accessNotes", value)}
        style={styles.input}
        multiline
        accessibilityLabel="Ambulance access notes"
      />
      <Text style={styles.label}>Door / entry notes</Text>
      <TextInput
        value={props.profile.doorNotes}
        onChangeText={(value) => set("doorNotes", value)}
        style={styles.input}
        multiline
        accessibilityLabel="Door and entry notes"
      />
      <Text style={styles.label}>Where the AED is</Text>
      <TextInput
        value={props.profile.aedNotes}
        onChangeText={(value) => set("aedNotes", value)}
        style={styles.input}
        multiline
        accessibilityLabel="AED location"
      />
      <Text style={styles.label}>Agreed roles</Text>
      <TextInput
        value={props.profile.roles}
        onChangeText={(value) => set("roles", value)}
        style={styles.input}
        multiline
        accessibilityLabel="Agreed emergency roles"
      />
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
  content: { padding: space.l, gap: space.m, paddingBottom: space.xl * 2 },
  title: { color: colors.text, fontSize: type.title, fontWeight: "700" },
  body: { color: colors.muted, fontSize: 18, lineHeight: 26 },
  label: { color: colors.text, fontSize: 18, fontWeight: "700" },
  input: {
    minHeight: 72,
    borderColor: colors.muted,
    borderWidth: 2,
    borderRadius: 8,
    color: colors.text,
    fontSize: type.body,
    padding: space.m,
    textAlignVertical: "top",
  },
  btn: {
    minHeight: 64,
    backgroundColor: colors.card,
    borderRadius: 10,
    justifyContent: "center",
    padding: space.m,
  },
  btnText: { color: colors.text, fontSize: type.button, fontWeight: "700" },
});
