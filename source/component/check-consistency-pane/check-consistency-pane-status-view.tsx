//

import {Box, Text} from "ink";
import Spinner from "ink-spinner";
import {ReactElement} from "react";


export const CheckConsistencyPaneStatusView = function ({
  status
}: {
  status: "processing" | "success" | "error" | null
}): ReactElement {

  const color = (status === "processing") ? "yellow" : (status === "success") ? "green" : (status === "error") ? "red" : undefined;

  return (
    <Box flexDirection="column" flexShrink={0}>
      <Box columnGap={1} flexDirection="row">
        <Box flexShrink={0}>
          <Text color={color} inverse={true}>
            {" "}
            {(status === "processing") ? (
              <Spinner type="line"/>
            ) : (status === "success") ? (
              "√"
            ) : (status === "error") ? (
              "×"
            ) : (
              "F"
            )}
            {" "}
          </Text>
        </Box>
        <Box flexGrow={1}>
          <Text color={color}>自動的に修正する</Text>
        </Box>
      </Box>
      <Box marginX={-1} borderStyle="single" borderColor="whiteBright" borderTop={true} borderBottom={false} borderLeft={false} borderRight={false}/>
    </Box>
  );

};
