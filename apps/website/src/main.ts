import { Effect, Layer } from "effect";
import { BrowserHost } from "effect/ui/html";
import { Lobby } from "./Lobby.ts";

// Launching the Layer mounts the component and keeps it mounted.
const Main = BrowserHost.mount(Lobby, {}, document.getElementById("app")!);

Layer.launch(Main).pipe(Effect.runFork);
