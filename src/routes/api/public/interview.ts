import { createFileRoute } from "@tanstack/react-router";
import type { Candidate } from "@/data/candidates";
import { runInterviewTurn, type ChatMessage } from "@/lib/interview.server";

type Session = { candidate: Candidate; messages: ChatMessage[] };

const sessions = new Map<string, Session>();

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

export const Route = createFileRoute("/api/public/interview")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const apiKey = process.env["LOVABLE_API_KEY"];
        if (!apiKey) return json({ error: "Interview agent unavailable" }, 503);

        let body: { sessionId?: string; candidate?: Candidate; message?: string };
        try {
          body = (await request.json()) as typeof body;
        } catch {
          return json({ error: "Malformed JSON body" }, 400);
        }

        const { sessionId, candidate, message } = body;
        if (!sessionId) return json({ error: "sessionId is required" }, 400);

        try {
          if (candidate && !sessions.has(sessionId)) {
            sessions.set(sessionId, { candidate, messages: [] });
            const result = await runInterviewTurn(candidate, [], apiKey);
            sessions.get(sessionId)!.messages.push({ role: "assistant", content: result.reply });
            return json({ reply: result.reply, done: false });
          }

          const session = sessions.get(sessionId);
          if (!session) return json({ error: "Unknown sessionId. Start a session first." }, 404);
          if (typeof message !== "string" || message.trim() === "") {
            return json({ error: "message is required" }, 400);
          }

          session.messages.push({ role: "user", content: message });
          const result = await runInterviewTurn(session.candidate, session.messages, apiKey);
          session.messages.push({ role: "assistant", content: result.reply });
          if (result.done) sessions.delete(sessionId);

          return json(
            result.done
              ? { reply: result.reply, done: true, feedback: result.feedback }
              : { reply: result.reply, done: false },
          );
        } catch (err) {
          console.error("interview api failed", err);
          return json({ error: "Interview agent failed. Please retry." }, 502);
        }
      },
    },
  },
});
