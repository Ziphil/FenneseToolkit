//

import {Box, Text} from "ink";
import {Word} from "ogorasso";
import {ReactElement} from "react";


export const CheckConsistencyPaneItem = function ({
  word
}: {
  word: Word
}): ReactElement {

  return (
    <Box paddingX={1} flexDirection="column" borderStyle="round" borderColor={"gray"}>
      <Text>{word.spelling} (#{word.number})</Text>
    </Box>
  );

};
