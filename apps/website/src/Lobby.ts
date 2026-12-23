import { Effect, Schema, Stream } from "effect";
import { Subscription, UiSchema } from "effect/ui";
import { Html } from "effect/ui/html";
import { RoomProtocol } from "server/protocol";
import { connect } from "typed-party/client";

const LobbyMessage = UiSchema.TaggedEnum({
  ReceivedClientCount: { count: Schema.Int },
});

const clientCounts = connect(RoomProtocol, {
  host: globalThis.location.host,
  party: "room",
  room: "lobby",
}).pipe(
  Effect.map(({ messages }) => messages),
  Stream.unwrap,
  Stream.map(({ count }) => LobbyMessage.ReceivedClientCount({ count })),
);

export const Lobby = Html.component({
  name: "Lobby",
  // `null` until the server sends the first count.
  model: Schema.Struct({ clientCount: Schema.NullOr(Schema.Int) }),
  message: LobbyMessage,
}).make({
  init: () => ({ clientCount: null }),
  update: {
    ReceivedClientCount: ($, { count }) => $.evolve({ clientCount: count }),
  },
  subscriptions: () => [Subscription.make("lobby", clientCounts)],
  view: (h, { clientCount }) =>
    h.main(
      h.h1("Hello, world!"),
      h.p(clientCount === null ? "Connecting…" : `Connected clients: ${clientCount}`),
    ),
});
