/* eslint-disable @typescript-eslint/naming-convention */

import {mkdir, writeFile} from "fs/promises";
import {Dictionary, readDictionary} from "ogorasso";
import path from "path";
import {ZPDIC_API_KEY} from "../constant/env";
import {DICTIONARY_OUTPUT_PATH} from "../constant/setting";
import {updateDictionary} from "../hook/dictionary";


export function updateDictionaryFromZpdic(): Promise<Dictionary> {
  return updateDictionary(fetchDictionary());
}

async function fetchDictionary(): Promise<Dictionary> {
  const rawWords = await fetchAllRawWords();
  const rawDictionary = {version: 1, words: rawWords};
  const json = JSON.stringify(rawDictionary);
  await mkdir(path.dirname(DICTIONARY_OUTPUT_PATH), {recursive: true});
  await writeFile(DICTIONARY_OUTPUT_PATH, json, {encoding: "utf-8"});
  const dictionary = readDictionary(json);
  dictionary.preprocess();
  return dictionary;
}

async function fetchAllRawWords(): Promise<Array<unknown>> {
  const words = [];
  let rest = true;
  while (rest) {
    const page = await fetchRawWordPage(words.length);
    words.push(...page.words);
    rest = page.words.length > 0 && words.length < page.total;
  }
  return words;
}

async function fetchRawWordPage(skip: number): Promise<{words: Array<unknown>, total: number}> {
  const params = new URLSearchParams({text: "", type: "part", skip: skip.toString(), limit: "100"});
  const response = await fetch(`https://zpdic.ziphil.com/api/v1/dictionary/fennese/words?${params}`, {headers: {"X-Api-Key": ZPDIC_API_KEY}});
  if (response.ok) {
    const body = await response.json() as {words: Array<unknown>, total: number};
    return {words: body.words, total: body.total};
  } else {
    throw new Error(`Failed to fetch words from ZpDIC API (status: ${response.status})`);
  }
}
