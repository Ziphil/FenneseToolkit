//

import {Box, Text} from "ink";
import Link from "ink-link";
import {Word} from "ogorasso";
import {ReactElement} from "react";


export const CheckConsistencyPaneItem = function ({
  word
}: {
  word: Word
}): ReactElement {

  return (
    <Box columnGap={1} flexDirection="row">
      <Box flexShrink={0}>
        <Text>•</Text>
      </Box>
      <Box flexDirection="row">
        <Text bold={true}>{word.spelling}</Text>
        <Text>{" ("}</Text>
        <Link url={`https://zpdic.ziphil.com/dictionary/fennese?kind=exact&number=${word.number}`} fallback={false}>{`#${word.number}`}</Link>
        <Text>{")"}</Text>
      </Box>
    </Box>
  );

};
