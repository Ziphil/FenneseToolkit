//

import {Text, useInput} from "ink";
import {ReactElement, Suspense} from "react";
import {Main} from "./main/main";


export const Root = function (
): ReactElement {

  useInput(() => {
  });

  return (
    <Suspense fallback={<Text dimColor={true}>LOADING</Text>}>
      <Main/>
    </Suspense>
  );

};
