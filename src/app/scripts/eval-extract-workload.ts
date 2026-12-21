import { extractWorkload } from "@/lib/intake";
import "dotenv/config";


const TEST_PROMPTS = [
  {
    name: "support-bot-and-nightly-tagger",
    prompt:
      "We run a support bot on GPT-4-class models, about 40k chats a month, long system prompt, and a nightly job that tags 200k tickets.",
  },
  {
    name: "daily-rag-and-weekly-eval",
    prompt:
      "Customer RAG search ~1500 queries a day with short answers, plus a weekly batch eval of 10k transcripts.",
  },
  {
    name: "ambiguous-short-input",
    prompt: "Need cheaper LLM bills for our app.",
  },
  {
    name: "empty-input-guard",
    prompt: "   ",
  },
];

async function main() {
  const results: Array<{ name: string; ok: boolean; detail: string }> = [];

  for (const item of TEST_PROMPTS) {
    const start = Date.now();
    const res = await extractWorkload(item.prompt);
    const ms = Date.now() - start;

    const validShape =
      res.success &&
      typeof res.id === "string" &&
      res.id.length > 0 &&
      (res.data === undefined || Array.isArray(res.data.lines));

    console.log(`\n=== ${item.name} (${ms}ms) ===`);
    console.dir(res, { depth: null, colors: true });

    results.push({
      name: item.name,
      ok: validShape,
      detail: res.success
        ? `id=${res.id}, lines=${res.data?.lines.length ?? 0}`
        : `reason=${res.reason}`,
    });
  }

  const passed = results.filter((r) => r.ok).length;
  const total = results.length;
  const rate = total === 0 ? 0 : (passed / total) * 100;

  console.log("\n=== Summary ===");
  console.table(results);
  console.log(`Success rate: ${passed}/${total} (${rate.toFixed(1)}%)`);

  if (passed < total) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});