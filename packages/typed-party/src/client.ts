import { Effect, Option, Queue, Stream } from "effect";
import { PartySocket } from "partysocket";
import type { PartySocketOptions } from "partysocket";
import type { Protocol } from "./protocol.ts";

/**
 * Joins a room until the Scope closes, reconnecting if the connection drops.
 * Messages sent while disconnected are delivered after reconnecting.
 */
export const connect = Effect.fnUntraced(function* <ClientMessage, ServerMessage>(
  protocol: Protocol<ClientMessage, ServerMessage>,
  options: PartySocketOptions,
) {
  const received = yield* Queue.unbounded<ServerMessage>();
  const socket = yield* Effect.acquireRelease(
    Effect.sync(() => {
      const partySocket = new PartySocket(options);
      partySocket.addEventListener("message", ({ data }) => {
        const message = protocol.server.decode(data);
        if (Option.isSome(message)) {
          Queue.offerUnsafe(received, message.value);
        }
      });
      return partySocket;
    }),
    (partySocket) => Effect.sync(() => partySocket.close()),
  );
  return {
    /** Each message goes to one reader, so run this Stream once. */
    messages: Stream.fromQueue(received),
    send: (message: ClientMessage) =>
      Effect.sync(() => socket.send(protocol.client.encode(message))),
  };
});
