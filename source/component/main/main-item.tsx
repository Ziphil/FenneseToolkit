//

import {Box, Text} from "ink";
import {ReactElement} from "react";


export const MainItem = function ({
  active,
  children
}: {
  active: boolean,
  children: string
}): ReactElement {

  return (
    <Box columnGap={1} flexDirection="row">
      <Text color={(active) ? "green" : "white"}>{(active) ? "❯" : " "}</Text>
      <Text color={(active) ? "green" : "white"}>{children}</Text>
    </Box>
  );

};
