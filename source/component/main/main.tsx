//

import {Box, Spacer, Text, useInput, useWindowSize} from "ink";
import {ReactElement, useState} from "react";
import {execute as executeFetch} from "../../function/fetch";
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
      if (index === 2) {
        executeFetch();
      }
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
