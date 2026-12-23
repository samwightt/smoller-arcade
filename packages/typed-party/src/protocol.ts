import { Schema } from "effect";

const direction = <Message, Encoded>(schema: Schema.Codec<Message, Encoded>) => {
  const json = Schema.fromJsonString(schema);
  return {
    encode: Schema.encodeSync(json),
    /** `None` when the data isn't a valid message. Never throws. */
    decode: Schema.decodeUnknownOption(json),
  };
};

/** Describes the messages each side of a room can send. Share it between the server and browser. */
export const defineProtocol = <Client, ClientEncoded, Server, ServerEncoded>(schemas: {
  readonly client: Schema.Codec<Client, ClientEncoded>;
  readonly server: Schema.Codec<Server, ServerEncoded>;
}) => ({
  client: direction(schemas.client),
  server: direction(schemas.server),
});

export type Protocol<Client, Server> = ReturnType<
  typeof defineProtocol<Client, unknown, Server, unknown>
>;
