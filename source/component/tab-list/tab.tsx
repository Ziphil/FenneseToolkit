//

import {Box, Text} from "ink";
import {ReactElement, ReactNode} from "react";


export const Tab = function ({
  active,
  children
}: {
  active: boolean,
  children: ReactNode
}): ReactElement {

  return (
    <Box
      paddingX={active ? 1 : 2}
      marginBottom={active ? -1 : 0}
      marginRight={-1}
      borderStyle={active ? {topLeft: "╭", top: "─", topRight: "╮", right: "│", bottomRight: "╰", bottom: " ", bottomLeft: "╯", left: "│"} : undefined}
      flexDirection="row"
      flexShrink={0}
    >
      <Text color={active ? "whiteBright" : "gray"}>
        {children}
      </Text>
    </Box>
  );

};
