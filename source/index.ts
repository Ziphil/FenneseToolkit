//

import {Command} from "commander";
import {execute as executeFetch} from "./function/fetch";
import {execute as executeSkill} from "./function/skill";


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
  program.parse(process.argv);
}

execute();