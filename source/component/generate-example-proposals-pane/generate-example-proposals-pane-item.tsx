//

import {Box, Text} from "ink";
import Spinner from "ink-spinner";
import {ReactElement} from "react";
import {ExampleProposal} from "../../function/generate-example-proposals";


export const GenerateExampleProposalsPaneItem = function ({
  proposal,
  status = null,
  index
}: {
  proposal: ExampleProposal,
  status?: "processing" | "success" | "error" | null,
  index: number
}): ReactElement {

  const color = (status === "processing") ? "yellow" : (status === "success") ? "green" : (status === "error") ? "red" : undefined;

  return (
    <Box paddingX={1} flexDirection="column" borderStyle="round" borderColor={color ?? "gray"}>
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
              `${(index + 1) % 10}`
            )}
            {" "}
          </Text>
        </Box>
        <Box flexGrow={1}>
          <Text color={color}>{proposal.japanese}</Text>
        </Box>
      </Box>
      <Box marginLeft={2} columnGap={1} flexDirection="row">
        <Box flexShrink={0}>
          <Text color={color} dimColor={true}>EN:</Text>
        </Box>
        <Box flexGrow={1}>
          <Text color={color}>{proposal.english}</Text>
        </Box>
      </Box>
      <Box marginLeft={2} columnGap={1} flexDirection="row">
        <Box flexShrink={0}>
          <Text color={color} dimColor={true}>ES:</Text>
        </Box>
        <Box flexGrow={1}>
          <Text color={color}>{proposal.spanish}</Text>
        </Box>
      </Box>
    </Box>
  );

};
