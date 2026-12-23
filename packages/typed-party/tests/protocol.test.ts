import { Option, Schema } from "effect";
import { expect, test } from "vite-plus/test";
import { defineProtocol } from "../src/protocol.ts";

const { client } = defineProtocol({
  client: Schema.TaggedStruct("PlayCard", { card: Schema.Int }),
  server: Schema.Never,
});

test("round-trips a message as JSON", () => {
  const message = { _tag: "PlayCard", card: 3 } as const;
  const json = client.encode(message);
  expect(JSON.parse(json)).toEqual(message);
  expect(client.decode(json)).toEqual(Option.some(message));
});

test.each([
  ["broken JSON", "{"],
  ["an unknown message", '{"_tag":"Cheat"}'],
  ["a wrong field type", '{"_tag":"PlayCard","card":"3"}'],
  ["binary data", new ArrayBuffer(1)],
])("rejects %s", (_name, data) => {
  expect(client.decode(data)).toEqual(Option.none());
});
