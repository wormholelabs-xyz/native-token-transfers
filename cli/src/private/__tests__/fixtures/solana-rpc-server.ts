// Local JSON-RPC HTTP server that answers the @solana/kit client with scripted replies.
export interface RecordedSolanaRpcRequest {
  method: string;
  params: unknown[];
  originHeader: string | null;
}

export type ScriptedSolanaRpcReply =
  | { result: unknown }
  | { httpStatus: number };

export function startScriptedSolanaRpcServer(
  replyToRequest: (method: string, params: unknown[]) => ScriptedSolanaRpcReply
) {
  const requests: RecordedSolanaRpcRequest[] = [];
  const server = Bun.serve({
    port: 0,
    hostname: "127.0.0.1",
    async fetch(httpRequest) {
      const body = (await httpRequest.json()) as {
        id: unknown;
        method: string;
        params: unknown[];
      };
      requests.push({
        method: body.method,
        params: body.params,
        originHeader: httpRequest.headers.get("origin"),
      });
      const reply = replyToRequest(body.method, body.params);
      if ("httpStatus" in reply)
        return new Response("", { status: reply.httpStatus });
      return Response.json({
        jsonrpc: "2.0",
        id: body.id,
        result: reply.result,
      });
    },
  });
  return {
    rpcUrl: `http://127.0.0.1:${server.port}`,
    requests,
    stop: () => server.stop(true),
  };
}

export function base64AccountData(accountData: Uint8Array): [string, "base64"] {
  return [Buffer.from(accountData).toString("base64"), "base64"];
}
