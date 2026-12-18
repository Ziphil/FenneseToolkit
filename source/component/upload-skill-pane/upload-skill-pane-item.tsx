//

import {Box, Text} from "ink";
import Spinner from "ink-spinner";
import {ReactElement} from "react";


export const UploadSkillPaneItem = function ({
  status,
  children
}: {
  status: "waiting" | "processing" | "completed",
  children: string
}): ReactElement {

  const color = (status === "waiting") ? "gray" : (status === "processing") ? "yellow" : "green";

  return (
    <Box columnGap={1} flexDirection="row">
      <Text color={color}>{(status === "completed") ? "√" : (status === "processing") ? <Spinner type="dots"/> : " "}</Text>
      <Text color={color}>{children}</Text>
    </Box>
  );

};
