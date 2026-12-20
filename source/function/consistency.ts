/* eslint-disable @typescript-eslint/naming-convention */

import {Word} from "ogorasso";
import {ZPDIC_API_KEY} from "../constant/env";
import {getDictionary} from "../hook/dictionary";


/** 各語基の見出し語形が実際の活用形になっているかチェックします。
 * そうでない語基の配列を返します。 */
export async function checkSpellings(): Promise<Array<Word>> {
  const dictionary = await getDictionary();
  const words = dictionary.words;
  const incorrectWords = [];
  for (const word of words) {
    const formSpecs = word.getAllPossibleInflectedFormSpecs();
    if (formSpecs.length > 0) {
      const hasForm = formSpecs.some((formSpec) => formSpec.form === word.spelling);
      if (!hasForm) {
        incorrectWords.push(word);
      }
    }
  }
  return incorrectWords;
}

/** 単純語の構造をもつ各語基について、その語根データの関連語基一覧に自身が含まれているかチェックします。
 * そうでない語基の配列を返します。 */
export async function checkRootWords(): Promise<Array<Word>> {
  const dictionary = await getDictionary();
  const words = dictionary.words;
  const rootMap = new Map(dictionary.roots.map((root) => [root.number, root]));
  const incorrectWords = [];
  for (const word of words) {
    if (word.anatomy?.kind === "simplex") {
      const root = rootMap.get(word.anatomy.root.number);
      const hasWord = root?.words.some((rootWord) => rootWord.number === word.number) ?? false;
      if (!hasWord) {
        incorrectWords.push(word);
      }
    }
  }
  return incorrectWords;
}

/** `checkRootWords` で検出された単語について、語根データの関連語基一覧に自身を追加します。
 * ZpDIC Online 上の語根データを取得し直して書き換えるので、オンライン上で既に登録済みの場合は何もしません。 */
export async function updateRootWord(word: Word): Promise<void> {
  if (word.anatomy?.kind === "simplex") {
    const rootNumber = word.anatomy.root.number;
    const rawRoot = await fetchRawWord(rootNumber);
    const nextRawRoot = addRootWordToRawRoot(rawRoot, word);
    if (nextRawRoot !== null) {
      await putRawWord(rootNumber, nextRawRoot);
    }
  } else {
    throw new Error(`Word does not have a simplex anatomy (word: ${word.spelling})`);
  }
}

/** 語根データの生データに、関連語基として語基を追加したものを返します。
 * 既に登録されている場合は `null` を返します。 */
function addRootWordToRawRoot(rawRoot: RawWord, word: Word): RawWord | null {
  const registered = rawRoot.sections.some((rawSection) => rawSection.relations.some((rawRelation) => rawRelation.titles.includes("語根") && rawRelation.number === word.number));
  if (!registered) {
    const sectionIndex = rawRoot.sections.findLastIndex((rawSection) => rawSection.equivalents.length > 0);
    if (sectionIndex >= 0) {
      const addedRawRelation = {titles: ["語根"], number: word.number, spelling: word.spelling};
      const sections = rawRoot.sections.map((rawSection, index) => (index === sectionIndex) ? {...rawSection, relations: [...rawSection.relations, addedRawRelation]} : rawSection);
      return {...rawRoot, sections};
    } else {
      throw new Error(`Root entry has no section to add words to (root: ${rawRoot.spelling})`);
    }
  } else {
    return null;
  }
}

async function fetchRawWord(number: number): Promise<RawWord> {
  const response = await fetch(`https://zpdic.ziphil.com/api/v1/dictionary/fennese/word/${number}`, {headers: {"X-Api-Key": ZPDIC_API_KEY}});
  if (response.ok) {
    const body = await response.json() as {word: RawWord};
    return body.word;
  } else {
    const body = await response.text();
    throw new Error(`Failed to fetch word from ZpDIC API (number: ${number}, status: ${response.status}, body: ${body})`);
  }
}

async function putRawWord(number: number, rawWord: RawWord): Promise<void> {
  const payloadWord = {
    spelling: rawWord.spelling,
    pronunciation: rawWord.pronunciation,
    tags: rawWord.tags,
    sections: rawWord.sections
  };
  const response = await fetch(`https://zpdic.ziphil.com/api/v1/dictionary/fennese/word/${number}`, {
    method: "PUT",
    headers: {"X-Api-Key": ZPDIC_API_KEY, "Content-Type": "application/json"},
    body: JSON.stringify({word: payloadWord})
  });
  if (response.ok) {
    await response.body?.cancel();
  } else {
    const body = await response.text();
    throw new Error(`Failed to update word on ZpDIC API (number: ${number}, status: ${response.status}, body: ${body})`);
  }
}

type RawWord = {
  spelling: string,
  pronunciation: string,
  tags: Array<string>,
  sections: Array<RawSection>
};
type RawSection = {
  equivalents: Array<unknown>,
  informations: Array<unknown>,
  phrases: Array<unknown>,
  variations: Array<unknown>,
  relations: Array<RawRelation>
};
type RawRelation = {
  titles: Array<string>,
  number: number,
  spelling: string
};