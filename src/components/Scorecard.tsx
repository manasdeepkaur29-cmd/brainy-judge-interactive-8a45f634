export type Feedback = {
  summary: string;
  strengths: string[];
  gaps: string[];
  next: string[];
};

const blocks = [
  { key: "strengths", label: "Strengths", accent: "text-teal" },
  { key: "gaps", label: "Gaps", accent: "text-ember" },
  { key: "next", label: "Next steps", accent: "text-primary-glow" },
] as const;

export function Scorecard({
  feedback,
  candidateName,
}: {
  feedback: Feedback;
  candidateName: string;
}) {
  return (
    <div id="report" className="mt-14 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="glass-panel overflow-hidden rounded-3xl">
        <div className="border-b border-border bg-primary/10 px-7 py-6">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-primary-glow">
            Feedback report
          </p>
          <h3 className="mt-2 text-2xl font-bold">{candidateName} — technical scorecard</h3>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            {feedback.summary}
          </p>
        </div>
        <div className="grid divide-border md:grid-cols-3 md:divide-x">
          {blocks.map((b) => (
            <div key={b.key} className="p-7">
              <p
                className={`font-mono text-[11px] uppercase tracking-[0.2em] ${b.accent}`}
              >
                {b.label}
              </p>
              <ul className="mt-4 space-y-3">
                {feedback[b.key].length === 0 && (
                  <li className="text-sm text-muted-foreground">Nothing recorded.</li>
                )}
                {feedback[b.key].map((item, i) => (
                  <li key={i} className="flex gap-3 text-sm leading-relaxed">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
