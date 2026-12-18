//

import {Box, Text} from "ink";
import {ReactElement} from "react";


export const MainItem = function ({
  selected,
  children
}: {
  selected: boolean,
  children: string
}): ReactElement {

  return (
    <Box columnGap={1} flexDirection="row">
      <Text color={(selected) ? "cyan" : "gray"}>{(selected) ? "❯" : " "}</Text>
      <Text color={(selected) ? "cyan" : "gray"}>{children}</Text>
    </Box>
  );

};
