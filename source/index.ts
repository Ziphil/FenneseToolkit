//

import {Command} from "commander";
import {execute as executeFetch} from "./function/fetch";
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
  program.parse(process.argv);
}

execute();