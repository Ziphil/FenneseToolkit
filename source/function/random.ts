//

import fs from "fs/promises";
import {Dictionary, Section, Word, readDictionary} from "ogorasso";
import {DICTIONARY_OUTPUT_PATH} from "../constant/setting";


export type RandomOptions = {
  count: number
};

export async function execute(options: RandomOptions): Promise<void> {
  const dictionary = await getDictionary();
  const words = getRandomWords(dictionary, options.count);
  if (words.length > 0) {
    console.log(words.map(formatWord).join("\n\n"));
  } else {
    console.log("[random] no word found");
  }
}

function getRandomWords(dictionary: Dictionary, count: number): Array<Word> {
  const words = [...dictionary.words];
  for (let index = words.length - 1 ; index > 0 ; index --) {
    const targetIndex = Math.floor(Math.random() * (index + 1));
    [words[index], words[targetIndex]] = [words[targetIndex], words[index]];
  }
  return words.slice(0, count);
}

function formatWord(word: Word, index: number): string {
  const zpdicUrl = `https://zpdic.ziphil.com/dictionary/fennese?kind=exact&number=${word.number}`;
  const lines = [`${index + 1}: ${word.spelling} (${zpdicUrl})`, ...word.sections.flatMap(formatSection)];
  return lines.join("\n");
}

function formatSection(section: Section): Array<string> {
  const lines = [] as Array<string>;
  for (const equivalent of section.equivalents) {
    if (!equivalent.hidden) {
      const titleString = (equivalent.titles.length > 0) ? `〈${equivalent.titles.join(", ")}〉 ` : "";
      lines.push(`  ${titleString}${equivalent.termString}`);
    }
  }
  for (const information of section.informations) {
    if (!information.hidden) {
      lines.push(`  ${information.title}:`);
      lines.push(...information.text.split("\n").map((textLine) => `    ${textLine}`));
    }
  }
  return lines;
}

async function getDictionary(): Promise<Dictionary> {
  const json = await fs.readFile(DICTIONARY_OUTPUT_PATH, "utf8");
  const dictionary = readDictionary(json);
  return dictionary;
}
