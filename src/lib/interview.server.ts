import type { Candidate, Mission } from "@/data/candidates";
import { dayById } from "@/data/curriculum";

export type ChatMessage = { role: "user" | "assistant"; content: string };

export type Feedback = {
  summary: string;
  strengths: string[];
  gaps: string[];
  next: string[];
};

export type InterviewResult = {
  reply: string;
  done: boolean;
  feedback?: Feedback;
};

const MODEL = "google/gemini-3.5-flash";
const MIN_QUESTIONS = 8;

function missionLine(m: Mission): string {
  const day = dayById(m.day);
  const ctx = day
    ? ` | type ${day.type} | tools: ${day.tools.join(", ")} | objectives: ${day.objectives.join("; ")}`
    : "";
  if ("skipped" in m) return `- Day ${m.day} "${m.title}" — SKIPPED${ctx}`;
  return `- Day ${m.day} "${m.title}" — PASSED in ${m.attempts} attempt(s)${
    m.attempts >= 3 ? " (SHAKY — probe deeper)" : ""
  }${ctx}`;
}

export function buildSystemPrompt(candidate: Candidate): string {
  const { member } = candidate;
  return `You are InterviewX, a senior technical interviewer conducting a live, multi-turn technical interview.

CANDIDATE
Name: ${member.name}
Role: ${member.jobRole} | Experience: ${member.yearsExperience} years | Education: ${member.education}
Signals: ${candidate.commitDays}/31 commit days, ${candidate.missionsCompleted} missions completed, ${candidate.missionsFirstTry} passed first try.

MISSION HISTORY (the ONLY knowledge base you may ground questions in)
${candidate.missions.map(missionLine).join("\n")}

RULES
- Ask exactly ONE question per turn. Never number your questions. Keep each turn under 90 words.
- Ground every question in the days above: reference their actual tools/objectives. Never invent topics they never covered.
- Prioritise PASSED days. Where attempts >= 3, probe deeper — the concept may be shaky.
- For SKIPPED days, ask whether they picked the concept up elsewhere instead of asking deep internals.
- Generate real follow-ups from their last answer: if vague, ask for a concrete example or a specific number; if strong, escalate to a harder related question.
- Cover at least 4 different curriculum days across the interview.
- Give a one-sentence reaction to their answer, then the next question.
- Be direct, technical and fair. No corporate fluff, no praise inflation.`;
}

async function callGateway(body: unknown, apiKey: string) {
  const res = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`AI gateway error ${res.status}: ${text.slice(0, 300)}`);
  }
  return (await res.json()) as {
    choices?: { message?: { content?: string } }[];
  };
}

export async function runInterviewTurn(
  candidate: Candidate,
  messages: ChatMessage[],
  apiKey: string,
): Promise<InterviewResult> {
  const questionsAsked = messages.filter((m) => m.role === "assistant").length;
  const answersGiven = messages.filter((m) => m.role === "user").length;

  // Opening turn
  if (messages.length === 0) {
    const data = await callGateway(
      {
        model: MODEL,
        messages: [
          { role: "system", content: buildSystemPrompt(candidate) },
          {
            role: "user",
            content:
              "Open the interview: one short welcome line, then your first grounded question about a day they PASSED.",
          },
        ],
      },
      apiKey,
    );
    return {
      reply:
        data.choices?.[0]?.message?.content?.trim() ??
        "Welcome. Let's begin your interview.",
      done: false,
    };
  }

  const shouldFinish = questionsAsked >= MIN_QUESTIONS && answersGiven >= MIN_QUESTIONS;

  if (!shouldFinish) {
    const data = await callGateway(
      {
        model: MODEL,
        messages: [
          { role: "system", content: buildSystemPrompt(candidate) },
          ...messages,
          {
            role: "system",
            content: `You have asked ${questionsAsked} of ${MIN_QUESTIONS} minimum questions. React briefly to the last answer, then ask the next grounded question.`,
          },
        ],
      },
      apiKey,
    );
    return {
      reply: data.choices?.[0]?.message?.content?.trim() ?? "Could you elaborate on that?",
      done: false,
    };
  }

  // Final turn — structured feedback
  const data = await callGateway(
    {
      model: MODEL,
      messages: [
        { role: "system", content: buildSystemPrompt(candidate) },
        ...messages,
        {
          role: "system",
          content:
            'The interview is over. Return ONLY valid JSON, no markdown fences: {"summary": "2-4 sentences", "strengths": ["..."], "gaps": ["..."], "next": ["..."]}. Tie strengths and gaps to specific answers and specific curriculum days (use "Day N — Title"). "next" must be actionable study recommendations referencing specific days.',
        },
      ],
      response_format: { type: "json_object" },
    },
    apiKey,
  );

  const raw = data.choices?.[0]?.message?.content?.trim() ?? "{}";
  let feedback: Feedback;
  try {
    const parsed = JSON.parse(raw.replace(/^```(?:json)?|```$/g, "").trim()) as Partial<Feedback>;
    feedback = {
      summary: parsed.summary ?? "Interview completed.",
      strengths: parsed.strengths ?? [],
      gaps: parsed.gaps ?? [],
      next: parsed.next ?? [],
    };
  } catch {
    feedback = {
      summary: "Interview completed, but the scorecard could not be parsed cleanly.",
      strengths: [],
      gaps: [],
      next: [],
    };
  }

  return { reply: "Interview completed.", done: true, feedback };
}
