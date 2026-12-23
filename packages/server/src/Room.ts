import type { Connection } from "partyserver";
import { TypedServer } from "typed-party/server";
import { RoomProtocol } from "./protocol.ts";

/** A multiplayer room. Each room name gets its own Durable Object. */
export class Room extends TypedServer(RoomProtocol) {
  // Lets Cloudflare unload an idle room without dropping its connections.
  static override options = { hibernate: true };

  override onConnect() {
    this.#broadcastCount();
  }

  override onClose(closed: Connection) {
    this.#broadcastCount(closed.id);
  }

  #broadcastCount(closedId?: string) {
    const open = [...this.getConnections()].filter(({ id }) => id !== closedId);
    this.broadcastMessage({ _tag: "ConnectedClientsChanged", count: open.length });
  }
}
