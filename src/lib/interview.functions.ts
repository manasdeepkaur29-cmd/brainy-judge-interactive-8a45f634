import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const missionSchema = z.union([
  z.object({ day: z.number(), title: z.string(), passed: z.literal(true), attempts: z.number() }),
  z.object({ day: z.number(), title: z.string(), skipped: z.literal(true) }),
]);

const candidateSchema = z.object({
  id: z.string(),
  member: z.object({
    name: z.string(),
    jobRole: z.string(),
    yearsExperience: z.number(),
    education: z.string(),
    status: z.string(),
  }),
  missions: z.array(missionSchema),
  commitDays: z.number(),
  missionsCompleted: z.number(),
  missionsFirstTry: z.number(),
});

const inputSchema = z.object({
  candidate: candidateSchema,
  messages: z.array(
    z.object({ role: z.enum(["user", "assistant"]), content: z.string() }),
  ),
});

export const interviewTurn = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => inputSchema.parse(data))
  .handler(async ({ data }) => {
    const apiKey = process.env["LOVABLE_API_KEY"];
    if (!apiKey) {
      return {
        reply: "The interview agent is not configured right now. Please try again later.",
        done: false as boolean,
      };
    }
    const { runInterviewTurn } = await import("./interview.server");
    try {
      return await runInterviewTurn(data.candidate, data.messages, apiKey);
    } catch (err) {
      console.error("interviewTurn failed", err);
      return {
        reply:
          "I hit a problem reaching the interview model. Send your answer again in a moment.",
        done: false as boolean,
      };
    }
  });
