//

import {useInput} from "ink";
import {ReactElement, Suspense} from "react";
import {useDictionaryVersion} from "../hook/dictionary";
import {LoadingView} from "./loading-view/loading-view";
import {Main} from "./main/main";


export const Root = function (
): ReactElement {

  const dictionaryVersion = useDictionaryVersion();

  useInput(() => {
  });

  return (
    <Suspense key={dictionaryVersion} fallback={<LoadingView/>}>
      <Main/>
    </Suspense>
  );

};
