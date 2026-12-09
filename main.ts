import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PLAN = `Make $1,000 in your first week, starting with no audience and no capital, by selling agent-built landing pages to local trades businesses. The agent does the work: it finds plumbers, roofers and electricians with no website or a broken one, writes each a personal email offering a one-page booking page, and builds the page in an afternoon. You charge $275 per business, paid upfront by card. Cost to start: $0, free agent tier, free hosting, free business listings. The maths: contact 150 businesses in days 1-2; about 10% reply (15); about 1 in 4 of those buys (4 clients). 4 x $275 = $1,100. Card fees take about 3% ($33), leaving $1,067. Stripe pays out in 2 days, so money from day-3 sales lands by day 5-7. Even if half the replies flake, two extra days of outreach covers it. First action today: ask your agent to list 20 local plumbers with no website and draft the first email.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const chars = [...PLAN].length;
if (chars < 1 || chars > 900 || PLAN.trim().length === 0) {
  throw new Error(`entry length ${chars} outside gate 1-900 or blank`);
}
writeFileSync(join(outDir, "entry.txt"), PLAN, "utf8");
console.log(`wrote entry.txt (${chars} chars) to ${outDir}`);
