import { BulletList, Card, Section } from "../components/ui.jsx";
import { AlertIcon } from "../components/icons.jsx";

const DAYS = [
  { day: "Day 1", tone: "text-ember", title: "A · Push", sub: "Bench", dot: "bg-ember" },
  { day: "Day 2", tone: "text-sand", title: "B · Squat", sub: "Back squat", dot: "bg-sand" },
  { day: "Rest", tone: "text-mute", title: "Off", sub: "Stretch 20 min", muted: true },
  { day: "Day 3", tone: "text-lime", title: "C · Back", sub: "Barbell row", dot: "bg-lime", ring: true },
  { day: "Day 4", tone: "text-ice", title: "D · Hinge", sub: "Deadlift", dot: "bg-ice" },
  { day: "Day 5", tone: "text-violet", title: "E · Width", sub: "Pull-up", dot: "bg-violet" },
  { day: "Rest", tone: "text-mute", title: "Off", sub: "Then repeat", muted: true },
];

const WHOLE_DAY_BLOCKS = [
  {
    label: "Block 1 · Morning · squat + push",
    time: "~60 min",
    items: [
      "Back Squat 3 × 5–6 · RIR 2 · rest 3–4 min + back-off 1 × 5–6 at ~90%, RIR 3",
      "Barbell Bench Press 3 × 5–6 · RIR 2 · rest 3 min + back-off 1 × 5–6 at ~90%, RIR 3",
      "Cable Lateral Raise 3 × 15–20 · RIR 0–1 · rest 60 s",
      "Rope Triceps Pushdown 3 × 12–15 · RIR 1 · rest 60 s",
    ],
  },
  {
    label: "Block 2 · Afternoon · hinge + pull",
    time: "~55 min",
    items: [
      "Deadlift — Conventional or Trap Bar 3 × 4–5 · RIR 3 · rest 3–4 min + back-off 1 × 5–6 at ~90%, RIR 3",
      "One-Arm Dumbbell Row 3 × 8–10 / arm · RIR 2 · rest 90 s",
      "Seated Cable Row — Neutral Grip 3 × 10–12 · RIR 1 · rest 90 s",
      "Face Pull 3 × 15–20 · RIR 1 · rest 60 s",
    ],
  },
  {
    label: "Block 3 · Evening · easy block + stretch",
    time: "~30 min",
    items: [
      "Standing Calf Raise 3 × 8–10 · RIR 1 · rest 60 s",
      "Hanging Knee Raise 3 × 10–15 · RIR 1 · rest 60 s",
      "20 min stretch & mobility session",
    ],
  },
];

export default function Rotation() {
  return (
    <Section id="rotation" band>
      <p className="eyebrow">How the week fits together</p>
      <h2 className="mt-2.5 max-w-2xl text-[1.65rem] font-bold leading-tight sm:text-[2.15rem]">
        A rotation, because your week won't look the same twice.
      </h2>
      <p className="mt-3.5 max-w-2xl text-[14px] leading-relaxed text-soft">
        You said 5–6 sessions ideally, closer to inconsistent in reality. So the plan doesn't use
        weekdays — it uses an order. Pick up the next letter whenever you walk in.
      </p>

      <div className="mt-7 overflow-hidden rounded-xl border border-line bg-panel">
        <div className="grid grid-cols-2 gap-px bg-line sm:grid-cols-4 lg:grid-cols-7">
          {DAYS.map((entry) => (
            <div
              key={entry.title + entry.day}
              className={`bg-panel px-3.5 py-4 ${entry.ring ? "ring-1 ring-inset ring-lime/30" : ""}`}
            >
              <p className={`font-mono text-[10px] uppercase tracking-wider ${entry.tone}`}>
                {entry.day}
              </p>
              <p
                className={`mt-1 font-display text-base font-bold sm:text-lg ${
                  entry.muted ? "text-mute" : ""
                }`}
              >
                {entry.title}
              </p>
              <p className="text-[11px] text-mute">{entry.sub}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <Card className="p-4 sm:p-5">
          <p className="eyebrow">If you get 6 days</p>
          <p className="mt-1.5 text-[13px] leading-relaxed text-soft">
            Add a <strong className="text-chalk">Day F: pump + conditioning</strong> — 30–40 min of
            lat pulldown 3×12, cable fly 3×12, lateral raise 3×15, curls 3×12, calves 3×15, then 15
            min easy cardio. High reps, no grinding.
          </p>
        </Card>
        <Card className="p-4 sm:p-5">
          <p className="eyebrow">If you get 4 days</p>
          <p className="mt-1.5 text-[13px] leading-relaxed text-soft">
            <strong className="text-chalk">A, B, C, D</strong>. You drop the dedicated width day, so
            add one extra set of lat pulldown to the end of Day C. The back still gets three touches.
          </p>
        </Card>
        <Card className="p-4 sm:p-5">
          <p className="eyebrow">If you get 2–3 days</p>
          <p className="mt-1.5 text-[13px] leading-relaxed text-soft">
            <strong className="text-chalk">A, C, D</strong> — push, back, hinge. Do them in that
            order, never two in one day. Two sessions a week still maintains; three builds.
          </p>
        </Card>
      </div>

      <Card className="mt-3 p-4 sm:p-5">
        <p className="eyebrow">If you get a whole day</p>
        <p className="mt-1.5 max-w-2xl text-[13px] leading-relaxed text-soft">
          One <strong className="text-chalk">whole day at the gym</strong>, split into three blocks
          with <strong className="text-chalk">2–3 h rest and a normal meal</strong> in between. Each
          block is its own short session: 5 min easy cardio and ramp sets on the main lift first,
          then work sets and a cool-down.
        </p>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {WHOLE_DAY_BLOCKS.map((block) => (
            <div key={block.label}>
              <h3 className="text-[14px] font-semibold text-chalk">{block.label}</h3>
              <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-mute">
                {block.time}
              </p>
              <BulletList className="mt-2" items={block.items} />
            </div>
          ))}
        </div>
        <BulletList
          className="mt-4 border-t border-line pt-4"
          marker="·"
          items={[
            "This replaces the rotation for that week — don't stack it on top.",
            "If only two blocks fit, drop Block 3 but keep the stretch.",
            "If you're tired, trim accessories before the compound.",
            "Stop a set when form changes.",
            "The 8-week block and double progression are unchanged: 2.5 kg upper, 5 kg lower.",
            "Log sets in the tracker under each exercise's home session.",
          ]}
        />
      </Card>

      <div className="mt-4 rounded-xl border border-ember/25 bg-ember/[0.04] p-4 sm:p-5">
        <h3 className="text-[15px] font-semibold">The rules for skipping</h3>
        <ul className="mt-2.5 space-y-2 text-[13px] leading-relaxed text-soft">
          {[
            "Missed a day? Do the next letter. Don't restart, don't double up.",
            "More than 10 days off? One ramp-back session at 60% weight and half the sets.",
            "Never put Day C and Day E back-to-back if you can help it — both are heavy pulling.",
            "Never train the same heavy lift on consecutive days. That's the whole reason for the rotation.",
          ].map((line) => (
            <li key={line} className="flex gap-2.5">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ember" />
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
