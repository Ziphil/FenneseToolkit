//

import {Box, Text} from "ink";
import {ReactElement} from "react";
import {ExampleProposal} from "../../function/example-proposal";


export const GenerateExampleProposalsPaneItem = function ({
  proposal,
  index
}: {
  proposal: ExampleProposal,
  index: number
}): ReactElement {

  return (
    <Box paddingX={1} flexDirection="column" borderStyle="round" borderColor="gray">
      <Box columnGap={1} flexDirection="row">
        <Box flexShrink={0}>
          <Text inverse={true}>{` ${(index + 1) % 10} `}</Text>
        </Box>
        <Box flexGrow={1}>
          <Text>{proposal.japanese}</Text>
        </Box>
      </Box>
      <Box marginLeft={2} columnGap={1} flexDirection="row">
        <Box flexShrink={0}>
          <Text dimColor={true}>EN:</Text>
        </Box>
        <Box flexGrow={1}>
          <Text>{proposal.english}</Text>
        </Box>
      </Box>
      <Box marginLeft={2} columnGap={1} flexDirection="row">
        <Box flexShrink={0}>
          <Text dimColor={true}>ES:</Text>
        </Box>
        <Box flexGrow={1}>
          <Text>{proposal.spanish}</Text>
        </Box>
      </Box>
    </Box>
  );

};
