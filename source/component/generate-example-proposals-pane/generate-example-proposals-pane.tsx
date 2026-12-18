//

import {Box, Text} from "ink";
import {ReactElement, useCallback, useEffect, useState} from "react";
import {ExampleProposal, ExampleProposalSource, generateExampleProposalsWithSource} from "../../function/example-proposal";
import {LoadingView} from "../loading-view";
import {GenerateExampleProposalsPaneItem} from "./generate-example-proposals-pane-item";


export const GenerateExampleProposalsPane = function ({
  onComplete
}: {
  onComplete: () => void
}): ReactElement {

  const [proposals, setProposals] = useState<Array<ExampleProposal> | null>(null);
  const [source, setSource] = useState<ExampleProposalSource | null>(null);

  const execute = useCallback(async function (): Promise<void> {
    const [proposals, source] = await generateExampleProposalsWithSource();
    setProposals(proposals);
    setSource(source);
  }, []);

  useEffect(() => {
    execute();
  }, []);

  return (
    <Box flexDirection="column">
      {(proposals !== null && source !== null) ? (
        <>
          <Box flexDirection="column">
            <Text>{source.word.spelling} (#{source.word.number})</Text>
            <Text>{source.equivalent.terms.join(", ")}</Text>
          </Box>
          <Box height={1}/>
          <Box flexDirection="column">
            {proposals.map((proposal, index) => (
              <GenerateExampleProposalsPaneItem key={proposal.japanese} proposal={proposal} index={index}/>
            ))}
          </Box>
        </>
      ) : (
        <LoadingView>
          例文を生成中
        </LoadingView>
      )}
    </Box>
  );

};