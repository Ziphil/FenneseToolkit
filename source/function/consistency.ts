//

import {Word} from "ogorasso";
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

/** 単純語の構造をもつ各語基について、その語根データの語基一覧に自身が含まれているかチェックします。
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