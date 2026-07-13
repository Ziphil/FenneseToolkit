//

import AdmZip from "adm-zip";
import fs from "fs/promises";
import {Dictionary, readDictionary, writeDictionary} from "ogorasso";
import path from "path";
import {CLAUDE_GLOBAL_SKILL_PATH} from "../constant/env";
import {DICTIONARY_OUTPUT_PATH, SKILL_NAME, SKILL_OUTPUT_PATH} from "../constant/setting";
import {execute as fetchDictionary} from "./fetch";


export type SkillOptions = {
  fetch: boolean
};

export async function execute(options: SkillOptions): Promise<void> {
  if (options.fetch) {
    await fetchDictionary();
  }
  const dictionary = await getDictionary();
  await updateClaudeSkillDictionary(dictionary);
  await updateClaudeSkillDocument();
  await packageClaudeSkill();
  console.log("[skill] done");
}

async function updateClaudeSkillDictionary(dictionary: Dictionary): Promise<void> {
  const skillDirectory = path.join(CLAUDE_GLOBAL_SKILL_PATH, SKILL_NAME);
  const output = writeDictionary(dictionary);
  await fs.writeFile(path.join(skillDirectory, "dictionary.fndc"), output);
}

async function updateClaudeSkillDocument(): Promise<void> {
  const skillDirectory = path.join(CLAUDE_GLOBAL_SKILL_PATH, SKILL_NAME);
  const skillDocumentPath = path.join(skillDirectory, "SKILL.md");
  const skillDocument = await fs.readFile(skillDocumentPath, "utf8");
  const dateString = getCurrentDateString();
  const updatedSkillDocument = skillDocument.replace(/(\*\*辞書スナップショット日\*\*: )\d{4}-\d{2}-\d{2}/, `$1${dateString}`).replace(/\*\*\d{4}-\d{2}-\d{2} 時点\*\*/, `**${dateString} 時点**`);
  await fs.writeFile(skillDocumentPath, updatedSkillDocument);
}

async function packageClaudeSkill(): Promise<void> {
  const skillDirectory = path.join(CLAUDE_GLOBAL_SKILL_PATH, SKILL_NAME);
  const zip = new AdmZip();
  zip.addLocalFolder(skillDirectory, SKILL_NAME);
  await fs.mkdir(path.dirname(SKILL_OUTPUT_PATH), {recursive: true});
  await zip.writeZipPromise(SKILL_OUTPUT_PATH);
  console.log(`[skill] created skill file: ${SKILL_NAME}.skill`);
}

async function getDictionary(): Promise<Dictionary> {
  const json = await fs.readFile(DICTIONARY_OUTPUT_PATH, "utf8");
  const dictionary = readDictionary(json);
  return dictionary;
}

function getCurrentDateString(): string {
  const date = new Date();
  const year = date.getFullYear().toString().padStart(4, "0");
  const month = (date.getMonth() + 1).toString().padStart(2, "0");
  const day = date.getDate().toString().padStart(2, "0");
  return `${year}-${month}-${day}`;
}

