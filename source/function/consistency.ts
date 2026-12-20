//

import {Word} from "ogorasso";
import {getDictionary} from "../hook/dictionary";


/** 各単語の見出し語形が実際の活用形になっているかチェックします。
 * そうでない単語の配列を返します。 */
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