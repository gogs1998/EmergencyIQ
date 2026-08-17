import { useMemo, useState } from "react";
import { SafeAreaView, StatusBar, StyleSheet } from "react-native";
import { activateKeepAwakeAsync, deactivateKeepAwake } from "expo-keep-awake";
import {
  findModule,
  gateModuleStart,
  startEvent,
  type Command,
  type EventSession,
} from "@emergencyiq/engine";
import { BlockedScreen } from "./src/screens/BlockedScreen";
import { DebriefScreen } from "./src/screens/DebriefScreen";
import { GuideScreen } from "./src/screens/GuideScreen";
import { HandoverScreen } from "./src/screens/HandoverScreen";
import { HomeScreen } from "./src/screens/HomeScreen";
import { KitScreen } from "./src/screens/KitScreen";
import { ProfileScreen, type PracticeProfile } from "./src/screens/ProfileScreen";
import {
  ReferenceDetailScreen,
  ReferenceListScreen,
} from "./src/screens/ReferenceScreen";
import { TrainingListScreen } from "./src/screens/TrainingListScreen";
import { inScopeModules, pack, RELEASE_BUILD } from "./src/pack";
import { colors } from "./src/theme";

type Screen =
  | { name: "home" }
  | { name: "blocked"; moduleId: string; reason: string }
  | { name: "training-list" }
  | { name: "guide" }
  | { name: "handover" }
  | { name: "debrief" }
  | { name: "kit" }
  | { name: "profile" }
  | { name: "reference" }
  | { name: "reference-detail"; moduleId: string };

export default function App() {
  const modules = useMemo(() => inScopeModules(), []);
  const [screen, setScreen] = useState<Screen>({ name: "home" });
  const [session, setSession] = useState<EventSession | null>(null);
  const [tick, setTick] = useState(0);
  const [owner, setOwner] = useState("");
  const [deputy, setDeputy] = useState("");
  const [profile, setProfile] = useState<PracticeProfile>({
    accessNotes: "",
    doorNotes: "",
    aedNotes: "",
    roles: "",
  });

  const refresh = () => setTick((value) => value + 1);

  const goHome = () => {
    void deactivateKeepAwake();
    setSession(null);
    setScreen({ name: "home" });
  };

  const attemptLive = (id: string) => {
    const module = findModule(pack, id);
    if (!module) {
      return;
    }
    const gated = gateModuleStart(module, {
      mode: "live",
      releaseBuild: RELEASE_BUILD,
    });
    if (!gated.ok) {
      setScreen({ name: "blocked", moduleId: id, reason: gated.message });
      return;
    }
    const started = startEvent({
      pack,
      module,
      mode: "live",
      releaseBuild: RELEASE_BUILD,
    });
    if (!started.ok) {
      setScreen({ name: "blocked", moduleId: id, reason: started.message });
      return;
    }
    void activateKeepAwakeAsync();
    setSession(started.session);
    setScreen({ name: "guide" });
  };

  const startTraining = (id: string) => {
    const module = findModule(pack, id);
    if (!module) {
      return;
    }
    const started = startEvent({
      pack,
      module,
      mode: "training",
      releaseBuild: RELEASE_BUILD,
    });
    if (!started.ok) {
      setScreen({ name: "blocked", moduleId: id, reason: started.message });
      return;
    }
    void activateKeepAwakeAsync();
    setSession(started.session);
    setScreen({ name: "guide" });
  };

  const onCommand = (command: Command) => {
    if (!session) {
      return;
    }
    const snap = session.dispatch(command);
    if (snap.phase === "handover") {
      setScreen({ name: "handover" });
    } else if (snap.phase === "ended") {
      void deactivateKeepAwake();
      setScreen({ name: "debrief" });
    }
    refresh();
  };

  const blockedModule =
    screen.name === "blocked" ? findModule(pack, screen.moduleId) : undefined;
  const referenceModule =
    screen.name === "reference-detail"
      ? findModule(pack, screen.moduleId)
      : undefined;

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" />
      {screen.name === "home" ? (
        <HomeScreen
          modules={modules}
          onLive={attemptLive}
          onTraining={() => setScreen({ name: "training-list" })}
          onReference={() => setScreen({ name: "reference" })}
          onKit={() => setScreen({ name: "kit" })}
          onProfile={() => setScreen({ name: "profile" })}
        />
      ) : null}
      {screen.name === "blocked" && blockedModule ? (
        <BlockedScreen
          title={blockedModule.title}
          reason={screen.reason}
          onHome={goHome}
          onTraining={
            blockedModule.scope === "in-scope"
              ? () => startTraining(blockedModule.id)
              : undefined
          }
        />
      ) : null}
      {screen.name === "training-list" ? (
        <TrainingListScreen
          modules={modules}
          onStart={startTraining}
          onHome={goHome}
        />
      ) : null}
      {screen.name === "guide" && session ? (
        <GuideScreen key={tick} session={session} onCommand={onCommand} />
      ) : null}
      {screen.name === "handover" && session ? (
        <HandoverScreen
          session={session}
          accessNotes={profile.accessNotes}
          onDone={() => {
            session.dispatch("done");
            void deactivateKeepAwake();
            setScreen({ name: "debrief" });
            refresh();
          }}
        />
      ) : null}
      {screen.name === "debrief" && session ? (
        <DebriefScreen session={session} onHome={goHome} />
      ) : null}
      {screen.name === "kit" ? (
        <KitScreen
          owner={owner}
          deputy={deputy}
          onOwner={setOwner}
          onDeputy={setDeputy}
          onHome={goHome}
        />
      ) : null}
      {screen.name === "profile" ? (
        <ProfileScreen profile={profile} onChange={setProfile} onHome={goHome} />
      ) : null}
      {screen.name === "reference" ? (
        <ReferenceListScreen
          modules={pack.modules}
          onOpen={(id) => setScreen({ name: "reference-detail", moduleId: id })}
          onHome={goHome}
        />
      ) : null}
      {screen.name === "reference-detail" && referenceModule ? (
        <ReferenceDetailScreen
          module={referenceModule}
          onBack={() => setScreen({ name: "reference" })}
        />
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
});
