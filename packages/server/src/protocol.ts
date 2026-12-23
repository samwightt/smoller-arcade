import { Schema } from "effect";
import { defineProtocol } from "typed-party";

export const RoomProtocol = defineProtocol({
  // Players can't send anything yet.
  client: Schema.Never,
  server: Schema.TaggedStruct("ConnectedClientsChanged", { count: Schema.Int }),
});
