import { exports } from "cloudflare:workers";
import { expect, test, vi } from "vite-plus/test";

const join = async (room: string) => {
  const response = await exports.default.fetch(`https://example.com/parties/room/${room}`, {
    headers: { Upgrade: "websocket" },
  });
  const socket = response.webSocket!;
  const received: Array<unknown> = [];
  socket.addEventListener("message", ({ data }) => {
    received.push(JSON.parse(String(data)));
  });
  socket.accept();
  return { socket, received };
};

const count = (value: number) => ({ _tag: "ConnectedClientsChanged", count: value });

const expectMessages = (client: { received: Array<unknown> }, messages: Array<unknown>) =>
  vi.waitFor(() => expect(client.received).toEqual(messages), { timeout: 4000 });

test("tells everyone in a room how many clients are connected", async () => {
  const first = await join("a");
  await expectMessages(first, [count(1)]);

  const second = await join("a");
  const elsewhere = await join("b");
  await expectMessages(second, [count(2)]);
  await expectMessages(elsewhere, [count(1)]);

  second.socket.close();
  await expectMessages(first, [count(1), count(2), count(1)]);
});

test("ignores invalid messages without dropping the connection", async () => {
  const first = await join("c");
  first.socket.send("not a real message");
  await join("c");
  await expectMessages(first, [count(1), count(2)]);
});
