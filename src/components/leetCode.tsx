const stats = [
  {
    title: "Total Solved",
    count: 238,
    total: "800+",
    note: "Across all platforms",
  },
  {
    title: "LeetCode Easy",
    count: 70,
    total: "of 850",
    note: "Accuracy-focused",
  },
  {
    title: "LeetCode Medium",
    count: 22,
    total: "of 1790",
    note: "Consistency building",
  },
  {
    title: "Codeforces",
    count: 146,
    total: "problems",
    note: "Competitive practice",
  },
];

export default function LeetCode() {
  return (
    <section id="problem-solving" className="wrap content selected">
      <h2 className="mb-8">Problem Solving</h2>

      <div className="mb-8">
        <p className="text-muted-foreground text-sm font-sans italic">
          Competitive programming statistics — LeetCode & Codeforces.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((stat) => (
          <div key={stat.title} className="border-t pt-5">
            <p className="font-serif text-4xl font-medium text-foreground leading-none mb-2">
              {stat.count}
            </p>

            <p className="text-foreground text-sm font-semibold font-sans mb-1">
              {stat.title}
            </p>
            <p className="dateline">{stat.total}</p>
            <p className="text-muted-foreground text-xs font-sans italic mt-1">
              {stat.note}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
