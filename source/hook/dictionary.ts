//

import fs from "fs/promises";
import {Dictionary, readDictionary} from "ogorasso";
import {use, useSyncExternalStore} from "react";
import {DICTIONARY_OUTPUT_PATH} from "../constant/setting";


let dictionaryPromise = null as Promise<Dictionary> | null;
let dictionaryVersion = 0;
const dictionaryListeners = new Set<() => void>();

export function useDictionary(): Dictionary {
  const dictionaryPromise = useSyncExternalStore(subscribeDictionary, getDictionaryPromise);
  const dictionary = use(dictionaryPromise);
  return dictionary;
}

export function useDictionaryVersion(): number {
  const dictionaryVersion = useSyncExternalStore(subscribeDictionary, getDictionaryVersion);
  return dictionaryVersion;
}

export async function getDictionary(): Promise<Dictionary> {
  return await getDictionaryPromise();
}

/** 辞書を与えられた Promise の結果で差し替えます。
 * Promise が解決するまでの間、`useDictionary` を使うコンポーネントはサスペンドします。 */
export function updateDictionary(promise: Promise<Dictionary>): Promise<Dictionary> {
  dictionaryPromise = promise;
  dictionaryVersion ++;
  for (const listener of dictionaryListeners) {
    listener();
  }
  return promise;
}

function getDictionaryPromise(): Promise<Dictionary> {
  if (dictionaryPromise === null) {
    dictionaryPromise = loadDictionary();
  }
  return dictionaryPromise;
}

function getDictionaryVersion(): number {
  return dictionaryVersion;
}

function subscribeDictionary(listener: () => void): () => void {
  dictionaryListeners.add(listener);
  return () => {
    dictionaryListeners.delete(listener);
  };
}

async function loadDictionary(): Promise<Dictionary> {
  const json = await fs.readFile(DICTIONARY_OUTPUT_PATH, "utf8");
  const dictionary = readDictionary(json);
  dictionary.preprocess();
  return dictionary;
}
