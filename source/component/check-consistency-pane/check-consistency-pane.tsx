//

import {Box, Text, useInput} from "ink";
import {Word} from "ogorasso";
import {ReactElement, useCallback, useEffect, useState} from "react";
import {checkRootWords, checkSpellings} from "../../function/consistency";
import {LoadingView} from "../loading-view";
import {ScrollableBox} from "../scrollable-box";
import {Tab, TabList} from "../tab-list";
import {CheckConsistencyPaneItem} from "./check-consistency-pane-item";


export const CheckConsistencyPane = function ({
  onComplete
}: {
  onComplete: () => void
}): ReactElement {

  const [incorrectWordLists, setIncorrectWordLists] = useState<Array<Array<Word>> | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);

  const execute = useCallback(async function (): Promise<void> {
    const incorrectWordLists = await Promise.all([checkSpellings(), checkRootWords()]);
    setIncorrectWordLists(incorrectWordLists);
  }, []);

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

  return (
    <Box flexDirection="column" flexGrow={1} flexShrink={1}>
      {(incorrectWordLists !== null) ? (
        <Box flexDirection="column" flexGrow={1} flexShrink={1}>
          <TabList>
            <Tab active={activeIndex === 0}>
              <Text>見出し語の誤り [{incorrectWordLists[0].length}]</Text>
            </Tab>
            <Tab active={activeIndex === 1}>
              <Text>語根の単語一覧の漏れ [{incorrectWordLists[1].length}]</Text>
            </Tab>
          </TabList>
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
