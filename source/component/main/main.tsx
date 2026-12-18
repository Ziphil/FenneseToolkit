//

import {Box, Spacer, Text, useInput, useWindowSize} from "ink";
import {ReactElement, useState} from "react";
import {updateSkill} from "source/function/update-skill";
import {uploadSkill} from "source/function/upload-skill";
import {updateDictionaryFromZpdic} from "../../function/fetch";
import {useDictionary} from "../../hook/dictionary";
import {MainItem} from "./main-item";


export const Main = function (
): ReactElement {

  const dictionary = useDictionary();
  const {rows: rowCount} = useWindowSize();

  const [index, setIndex] = useState(0);

  useInput((input, key) => {
    if (key.upArrow) {
      setIndex((index) => (index - 1 + 3) % 3);
    } else if (key.downArrow) {
      setIndex((index) => (index + 1 + 3) % 3);
    } else if (key.return) {
      executeCommand(index);
    }
  });

  return (
    <Box height={rowCount} flexDirection="row">
      <Box paddingX={1} flexDirection="column" borderStyle="single" flexGrow={0} flexShrink={0}>
        <MainItem active={index === 0}>Claude スキルの更新</MainItem>
        <MainItem active={index === 1}>例文生成</MainItem>
        <Spacer/>
        <MainItem active={index === 2}>辞書の再取得</MainItem>
      </Box>
      <Box paddingX={1} flexDirection="column" borderStyle="double" flexGrow={1} flexShrink={1}>
        <Text>メイン画面</Text>
        <Text dimColor={true}>{dictionary.words.length} 語</Text>
      </Box>
    </Box>
  );

};


async function executeCommand(index: number): Promise<void> {
  if (index === 0) {
    await updateSkill();
    await uploadSkill();
  } else if (index === 1) {
  } else if (index === 2) {
    await updateDictionaryFromZpdic();
  }
}
