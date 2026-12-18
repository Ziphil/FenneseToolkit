//

import {Box, Text, useInput} from "ink";
import {ReactElement} from "react";


export const Root = function (
): ReactElement {

  useInput(() => {
  });

  return (
    <Box flexDirection="column">
      <Text color="green">Hello, world!</Text>
      <Text dimColor={true}>Ctrl+C で終了します。</Text>
    </Box>
  );

};
