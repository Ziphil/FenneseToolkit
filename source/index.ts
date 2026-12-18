//

import {Command} from "commander";
import {execute as executeExample} from "./function/example";
import {execute as executeFetch} from "./function/fetch";
import {execute as executeRandom} from "./function/random";
import {execute as executeSkill} from "./function/skill";
import {execute as executeUpload} from "./function/upload";


async function execute(): Promise<void> {
  const program = new Command();
  program
    .command("fetch")
    .summary("フェンナ語辞書を ZpDIC Online から取得します。")
    .action(() => executeFetch());
  program
    .command("skill")
    .summary("フェンナ語辞書参照 Claude スキルを更新します。")
    .option("--no-fetch", "辞書の取得をスキップします。")
    .action((options) => executeSkill(options));
  program
    .command("upload")
    .summary("フェンナ語辞書参照 Claude スキルを Google Drive にアップロードします。")
    .option("--no-skill", "スキルの更新をスキップします。")
    .option("--no-fetch", "辞書の取得をスキップします。")
    .action((options) => executeUpload(options));
  program
    .command("random")
    .summary("フェンナ語辞書からランダムに単語を抽出して表示します。")
    .option("--count <count>", "抽出する単語の個数を指定します。", (value) => +value, 1)
    .action((options) => executeRandom(options));
  program
    .command("example")
    .summary("フェンナ語辞書からランダムに単語を選び、その訳語を含む例文を Claude で生成します。")
    .action(() => executeExample());
  console.log("");
  program.parse(process.argv);
}

execute();