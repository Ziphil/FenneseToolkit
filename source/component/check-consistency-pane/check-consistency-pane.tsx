//

import {Box, Text, useInput} from "ink";
import {Word} from "ogorasso";
import {ReactElement, useCallback, useEffect, useState} from "react";
import {checkSpellings} from "../../function/consistency";
import {LoadingView} from "../loading-view";
import {ScrollableBox} from "../scrollable-box";
import {Tab, TabList} from "../tab-list";
import {CheckConsistencyPaneItem} from "./check-consistency-pane-item";


export const CheckConsistencyPane = function ({
  onComplete
}: {
  onComplete: () => void
}): ReactElement {

  const [incorrectWords, setIncorrectWords] = useState<Array<Word> | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);

  const execute = useCallback(async function (): Promise<void> {
    const incorrectWords = await checkSpellings();
    setIncorrectWords(incorrectWords);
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
      {(incorrectWords !== null) ? (
        <Box flexDirection="column" flexGrow={1} flexShrink={1}>
          <TabList>
            <Tab active={activeIndex === 0}>
              <Text>見出し語の誤り</Text>
            </Tab>
          </TabList>
          <ScrollableBox>
            <Box flexDirection="column">
              {incorrectWords.map((word) => (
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
