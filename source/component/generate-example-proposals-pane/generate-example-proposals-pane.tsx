//

import {Box, Text, useInput} from "ink";
import {ReactElement, useCallback, useEffect, useRef, useState} from "react";
import {ExampleProposal, ExampleProposalSource, generateExampleProposalsWithSource} from "../../function/generate-example-proposals";
import {uploadExampleProposal} from "../../function/upload-example-proposal";
import {LoadingView} from "../loading-view";
import {ScrollableBox} from "../scrollable-box";
import {GenerateExampleProposalsPaneItem} from "./generate-example-proposals-pane-item";


export const GenerateExampleProposalsPane = function ({
  onComplete
}: {
  onComplete: () => void
}): ReactElement {

  const [proposals, setProposals] = useState<Array<ExampleProposal> | null>(null);
  const [source, setSource] = useState<ExampleProposalSource | null>(null);

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [status, setStatus] = useState<"processing" | "success" | "error" | null>(null);
  const uploadingRef = useRef(false);

  const execute = useCallback(async function (): Promise<void> {
    const [proposals, source] = await generateExampleProposalsWithSource();
    setProposals(proposals);
    setSource(source);
  }, []);

  const upload = useCallback(async function (proposal: ExampleProposal, source: ExampleProposalSource, index: number): Promise<void> {
    uploadingRef.current = true;
    setSelectedIndex(index);
    setStatus("processing");
    try {
      await uploadExampleProposal(proposal, source);
      setStatus("success");
    } catch {
      setStatus("error");
    } finally {
      uploadingRef.current = false;
    }
  }, []);

  useEffect(() => {
    execute();
  }, []);

  useInput((input) => {
    if (proposals !== null && source !== null && !uploadingRef.current && /^[0-9]$/.test(input)) {
      const index = (+input + 9) % 10;
      if (index < proposals.length) {
        upload(proposals[index], source, index);
      }
    }
  });

  return (
    <Box flexDirection="column" flexGrow={1} flexShrink={1}>
      {(proposals !== null && source !== null) ? (
        <ScrollableBox>
          <Box flexDirection="column">
            <Text>{source.word.spelling} (#{source.word.number})</Text>
            <Text>{source.equivalent.terms.join(", ")}</Text>
          </Box>
          <Box height={1}/>
          <Box flexDirection="column">
            {proposals.map((proposal, index) => (
              <GenerateExampleProposalsPaneItem
                key={proposal.japanese}
                proposal={proposal}
                status={(index === selectedIndex) ? status : null}
                index={index}
              />
            ))}
          </Box>
        </ScrollableBox>
      ) : (
        <LoadingView>
          例文を生成中
        </LoadingView>
      )}
    </Box>
  );

};
