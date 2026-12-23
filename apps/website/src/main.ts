import { Effect, Layer } from "effect";
import { BrowserHost } from "effect/ui/html";
import { Hello } from "./Hello.ts";

// Launching the Layer mounts the component and keeps it mounted.
const Main = BrowserHost.mount(Hello, {}, document.getElementById("app")!);

Layer.launch(Main).pipe(Effect.runFork);
