import { Option } from "effect";
import { Server } from "partyserver";
import type { Connection, WSMessage } from "partyserver";
import type { Protocol } from "./protocol.ts";

/** A PartyServer `Server` that only sends and receives the protocol's messages. */
export const TypedServer = <ClientMessage, ServerMessage>(
  protocol: Protocol<ClientMessage, ServerMessage>,
) =>
  class extends Server {
    /** Override this instead of `onMessage`. Invalid messages are dropped before they get here. */
    onClientMessage(_sender: Connection, _message: ClientMessage): void | Promise<void> {}

    sendMessage(connection: Connection, message: ServerMessage) {
      connection.send(protocol.server.encode(message));
    }

    /** Sends to everyone in the room, except the connection ids in `without`. */
    broadcastMessage(message: ServerMessage, without?: Array<string>) {
      this.broadcast(protocol.server.encode(message), without);
    }

    override onMessage(sender: Connection, data: WSMessage) {
      const message = protocol.client.decode(data);
      return Option.isSome(message) ? this.onClientMessage(sender, message.value) : undefined;
    }
  };
