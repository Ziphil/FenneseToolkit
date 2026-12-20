//

import {Box} from "ink";
import {Word} from "ogorasso";
import {ReactElement, useCallback, useEffect, useState} from "react";
import {checkSpellings} from "../../function/consistency";
import {LoadingView} from "../loading-view";
import {ScrollableBox} from "../scrollable-box";
import {CheckConsistencyPaneItem} from "./check-consistency-pane-item";


export const CheckConsistencyPane = function ({
  onComplete
}: {
  onComplete: () => void
}): ReactElement {

  const [incorrectWords, setIncorrectWords] = useState<Array<Word> | null>(null);

  const execute = useCallback(async function (): Promise<void> {
    const incorrectWords = await checkSpellings();
    setIncorrectWords(incorrectWords);
  }, []);

  useEffect(() => {
    execute();
  }, []);

  return (
    <Box flexDirection="column" flexGrow={1} flexShrink={1}>
      {(incorrectWords !== null) ? (
        <ScrollableBox>
          <Box flexDirection="column">
            {incorrectWords.map((word) => (
              <CheckConsistencyPaneItem key={word.number} word={word}/>
            ))}
          </Box>
        </ScrollableBox>
      ) : (
        <LoadingView>
          チェック中
        </LoadingView>
      )}
    </Box>
  );

};
