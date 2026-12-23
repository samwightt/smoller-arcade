import { Schema } from "effect";
import { Html } from "effect/ui/html";

export const Hello = Html.component({
  name: "Hello",
  model: Schema.Struct({}),
  message: Schema.Never,
}).make({
  init: () => ({}),
  update: {},
  view: (h) => h.h1("Hello, world!"),
});
