import { Server } from "partyserver";
import type { Connection, WSMessage } from "partyserver";

/** A multiplayer room. Each room name gets its own Durable Object. */
export class Room extends Server {
  // Lets Cloudflare unload an idle room without dropping its connections.
  static override options = { hibernate: true };

  override onMessage(sender: Connection, message: WSMessage) {
    this.broadcast(message, [sender.id]);
  }
}
