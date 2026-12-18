//

import fs from "fs/promises";
import {Dictionary, readDictionary} from "ogorasso";
import {DICTIONARY_OUTPUT_PATH} from "./setting";


let dictionaryPromise = loadDictionary();

export async function getDictionary(): Promise<Dictionary> {
  return await dictionaryPromise;
}

export async function reloadDictionary(): Promise<Dictionary> {
  dictionaryPromise = loadDictionary();
  return await dictionaryPromise;
}

async function loadDictionary(): Promise<Dictionary> {
  const json = await fs.readFile(DICTIONARY_OUTPUT_PATH, "utf8");
  const dictionary = readDictionary(json);
  return dictionary;
}
