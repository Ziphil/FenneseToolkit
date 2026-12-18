/* eslint-disable quote-props, @typescript-eslint/naming-convention */

import Anthropic from "@anthropic-ai/sdk";
import {betaZodOutputFormat} from "@anthropic-ai/sdk/helpers/beta/zod";
import {Equivalent, Section, Word} from "ogorasso";
import {z} from "zod";
import {getDictionary} from "../constant/dictionary";
import {ANTHROPIC_API_KEY} from "../constant/env";


type ExampleSentence = {
  japanese: string,
  english: string,
  spanish: string
};

type ExampleSentenceSpec = {
  word: Word,
  section: Section,
  equivalent: Equivalent,
  sentences: Array<ExampleSentence>
};

const SCHEMA = z.object({
  sentences: z.array(z.object({
    japanese: z.string(),
    english: z.string(),
    spanish: z.string()
  }))
});

const SYSTEM_PROMPT = `
ユーザーがテーマとなる日本語の単語の候補を鉤括弧に囲んで伝えるので、その単語を用いた例文を 10 個作ってください。

テーマの単語について:
- 候補は、ある 1 つの語義に対応し得る日本語の単語を複数並べたものである。各例文では、候補のうちどれか 1 つが使われていれば良い。
- 候補が共通してもつ語義だけを使い、それ以外の語義では使わない。
- 品詞などの補足情報が添えられている場合は、それに合う使い方をする。

例文を作成するときのルール:
- 最初の 5 個は A2 レベルまでの語彙で、残りの 5 個は B1 レベルまでの語彙を使う。
  - レベルは語彙の範囲のみを制限するもので、文の長さは制限しない。A2 レベルの例文でも「医者は私の背中を注意深く調べました」程度の長さがあって良い。
- A2 レベルと B1 レベルそれぞれの 5 文について、最初の 3 文は単文 (接続詞や関係詞などを使わないもの) とし、残りの 2 文は複文 (接続詞や関係詞によって節を 2 つもつもの) とする。
  - 単文・複文の区別は日本語の文に対して適用する。
- 特定の言語や文化に依存する成句や慣用句は避ける。

翻訳についてのルール:
- 各例文について、日本語の文を英語とスペイン語に直訳したものを付ける。
- 直訳では、日本語の文の内容と構造をできるだけ忠実に保ちつつ、文法的に正しい文にする。
- 英語はイギリス英語、スペイン語はスペインのスペイン語で訳す。

出力のフォーマット:
- sentences 配列に、10 個の例文を A2 レベルの 5 文→ B1 レベルの 5 文の順に並べる。
- 各要素の japanese に日本語の文を、english に英語訳を、spanish にスペイン語訳を入れる。
`.trim();

export async function execute(): Promise<void> {
  const spec = await generateRandomExampleSentenceSpec();
  console.log(formatExampleSentenceSpec(spec));
}

export async function generateRandomExampleSentenceSpec(): Promise<ExampleSentenceSpec> {
  const dictionary = await getDictionary();
  const candidateWords = dictionary.words.filter((word) => word.sections.some(hasCandidateEquivalent));
  if (candidateWords.length > 0) {
    const word = pickRandom(candidateWords);
    const section = pickRandom(word.sections.filter(hasCandidateEquivalent));
    const equivalent = pickRandom(getCandidateEquivalents(section));
    const sentences = await generateExampleSentences(equivalent);
    return {word, section, equivalent, sentences};
  } else {
    throw new Error("no word with visible equivalents found");
  }
}

async function generateExampleSentences(equivalent: Equivalent): Promise<Array<ExampleSentence>> {
  const client = new Anthropic({apiKey: ANTHROPIC_API_KEY});
  const response = await client.beta.messages.parse({
    "model": "claude-opus-5-5",
    "max_tokens": 16000,
    "betas": ["server-side-fallback-2026-07-01"],
    "fallbacks": "default",
    "output_config": {
      "effort": "medium",
      "format": betaZodOutputFormat(SCHEMA)
    },
    "system": SYSTEM_PROMPT,
    "messages": [{"role": "user", "content": createUserPrompt(equivalent)}]
  });
  if (response["stop_reason"] !== "refusal" && response["parsed_output"] !== null) {
    return response["parsed_output"].sentences;
  } else {
    throw new Error(`failed to generate example sentences (stop reason: ${response.stop_reason})`);
  }
}

function createUserPrompt(equivalent: Equivalent): string {
  const termString = equivalent.terms.map((term) => `「${term}」`).join("");
  const lines = [`テーマの単語: ${termString}`];
  if (equivalent.titles.length > 0) {
    lines.push(`補足情報: ${equivalent.titles.join(", ")}`);
  }
  return lines.join("\n");
}

function hasCandidateEquivalent(section: Section): boolean {
  return getCandidateEquivalents(section).length > 0;
}

function getCandidateEquivalents(section: Section): Array<Equivalent> {
  return section.equivalents.filter((equivalent) => !equivalent.hidden && equivalent.terms.length > 0);
}

function pickRandom<T>(items: ReadonlyArray<T>): T {
  return items[Math.floor(Math.random() * items.length)];
}

function formatExampleSentenceSpec(spec: ExampleSentenceSpec): string {
  const zpdicUrl = `https://zpdic.ziphil.com/dictionary/fennese?kind=exact&number=${spec.word.number}`;
  const titleString = (spec.equivalent.titles.length > 0) ? `〈${spec.equivalent.titles.join(", ")}〉 ` : "";
  const lines = [`${spec.word.spelling} (${zpdicUrl})`, `  ${titleString}${spec.equivalent.terms.join(", ")}`];
  for (const [index, sentence] of spec.sentences.entries()) {
    lines.push(`${index + 1}. ${sentence.japanese}`);
    lines.push(`  EN: ${sentence.english}`);
    lines.push(`  ES: ${sentence.spanish}`);
  }
  return lines.join("\n");
}
