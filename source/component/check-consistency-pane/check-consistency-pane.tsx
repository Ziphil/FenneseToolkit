//

import {Box, Text, useInput} from "ink";
import {Word} from "ogorasso";
import {ReactElement, useCallback, useEffect, useRef, useState} from "react";
import {checkRootWords, checkSpellings, updateRootWord} from "../../function/consistency";
import {LoadingView} from "../loading-view";
import {ScrollableBox} from "../scrollable-box";
import {Tab, TabList} from "../tab-list";
import {CheckConsistencyPaneItem} from "./check-consistency-pane-item";
import {CheckConsistencyPaneStatusView} from "./check-consistency-pane-status-view";


export const CheckConsistencyPane = function ({
  onComplete
}: {
  onComplete: () => void
}): ReactElement {

  const [activeIndex, setActiveIndex] = useState(0);

  const [incorrectWordLists, setIncorrectWordLists] = useState<Array<Array<Word>> | null>(null);
  const [status, setStatus] = useState<"processing" | "success" | "error" | null>(null);
  const processingRef = useRef(false);

  const execute = useCallback(async function (): Promise<void> {
    const incorrectWordLists = await Promise.all([checkSpellings(), checkRootWords()]);
    setIncorrectWordLists(incorrectWordLists);
  }, []);

  const updateRootWords = useCallback(async function (): Promise<void> {
    if (!processingRef.current && incorrectWordLists !== null) {
      processingRef.current = true;
      setStatus("processing");
      try {
        await Promise.all(incorrectWordLists[1].map((word) => updateRootWord(word)));
        setStatus("success");
      } catch {
        setStatus("error");
      } finally {
        processingRef.current = false;
      }
    }
  }, [incorrectWordLists]);

  useEffect(() => {
    execute();
  }, []);

  useInput((input, key) => {
    if (key.leftArrow) {
      setActiveIndex((activeIndex - 1 + 2) % 2);
    } else if (key.rightArrow) {
      setActiveIndex((activeIndex + 1) % 2);
    }
  });

  useInput((input, key) => {
    if (activeIndex === 1 && input === "f") {
      updateRootWords();
    }
  });

  return (
    <Box flexDirection="column" flexGrow={1} flexShrink={1}>
      {(incorrectWordLists !== null) ? (
        <Box flexDirection="column" flexGrow={1} flexShrink={1}>
          <TabList>
            <Tab active={activeIndex === 0}>
              <Text>見出し語の誤り [{incorrectWordLists[0].length}]</Text>
            </Tab>
            <Tab active={activeIndex === 1}>
              <Text>語根登録の漏れ [{incorrectWordLists[1].length}]</Text>
            </Tab>
          </TabList>
          {(activeIndex === 1) && (
            <CheckConsistencyPaneStatusView status={status}/>
          )}
          <ScrollableBox key={activeIndex}>
            <Box flexDirection="column">
              {incorrectWordLists[activeIndex].map((word) => (
                <CheckConsistencyPaneItem key={word.number} word={word}/>
              ))}
            </Box>
          </ScrollableBox>
        </Box>
      ) : (
        <LoadingView>
          チェック中
        </LoadingView>
      )}
    </Box>
  );

};
