//

import {Box} from "ink";
import {ReactElement, ReactNode} from "react";


export const TabList = function ({
  children
}: {
  children: ReactNode
}): ReactElement {

  return (
    <Box
      marginX={-1}
      paddingX={1}
      borderStyle="single"
      borderColor="whiteBright"
      borderBottom={true}
      borderTop={false}
      borderLeft={false}
      borderRight={false}
      flexDirection="row"
      alignItems="flex-end"
      flexShrink={0}
    >
      {children}
    </Box>
  );

};
