//

import {Text, useInput} from "ink";
import {ReactElement, Suspense} from "react";
import {useDictionaryVersion} from "../hook/dictionary";
import {Main} from "./main/main";


export const Root = function (
): ReactElement {

  const dictionaryVersion = useDictionaryVersion();

  useInput(() => {
  });

  return (
    <Suspense key={dictionaryVersion} fallback={<Text dimColor={true}>LOADING</Text>}>
      <Main/>
    </Suspense>
  );

};
