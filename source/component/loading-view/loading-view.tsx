//

import {Box, Text} from "ink";
import Spinner from "ink-spinner";
import {ReactElement} from "react";


export const LoadingView = function ({
  children = "読み込み中"
}: {
  children?: string
}): ReactElement {

  return (
    <Box columnGap={1} flexDirection="row">
      <Text dimColor={true}><Spinner type="dots"/></Text>
      <Text dimColor={true}>{children}</Text>
    </Box>
  );

};
