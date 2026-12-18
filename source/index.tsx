//

import {Command} from "commander";
import {render} from "ink";
import {Root} from "./component/root";
import {updateDictionaryFromZpdic} from "./function/fetch";
import {packageSkill, updateSkill} from "./function/update-skill";
import {uploadSkill} from "./function/upload-skill";


async function execute(): Promise<void> {
  if (process.argv.length > 2) {
    await executeCommand();
  } else {
    render(<Root/>, {alternateScreen: true});
  }
}

async function executeCommand(): Promise<void> {
  const program = new Command();
  program
    .command("skill")
    .summary("フェンナ語辞書を ZpDIC Online から取得し直し、Claude スキルを更新して Google Drive にアップロードします。")
    .action(async () => {
      await updateDictionaryFromZpdic();
      await updateSkill();
      await packageSkill();
      await uploadSkill();
      console.log("[skill] done");
    });
  await program.parseAsync(process.argv);
}

execute();
