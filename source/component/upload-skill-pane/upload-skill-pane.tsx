//

import {Box, Text} from "ink";
import {ReactElement, useCallback, useEffect, useState} from "react";
import {packageSkill, updateSkill} from "../../function/update-skill";
import {uploadSkill} from "../../function/upload-skill";
import {UploadSkillPaneItem} from "./upload-skill-pane-item";


export const UploadSkillPane = function ({
  onComplete
}: {
  onComplete: () => void
}): ReactElement {

  const [progress, setProgress] = useState(0);

  const execute = useCallback(async function (): Promise<void> {
    await updateSkill();
    setProgress(1);
    await packageSkill();
    setProgress(2);
    await uploadSkill();
    setProgress(3);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    onComplete();
  }, []);

  useEffect(() => {
    execute();
  }, []);

  return (
    <Box flexDirection="column">
      <UploadSkillPaneItem status={getStatus(0, progress)}>
        ローカルのスキルを更新
      </UploadSkillPaneItem>
      <UploadSkillPaneItem status={getStatus(1, progress)}>
        スキルファイルをパッケージ化
      </UploadSkillPaneItem>
      <UploadSkillPaneItem status={getStatus(2, progress)}>
        スキルファイルをアップロード
      </UploadSkillPaneItem>
      {progress >= 3 && (
        <>
          <Box height={1}/>
          <Text color="green">完了</Text>
        </>
      )}
    </Box>
  );

};


function getStatus(index: number, progress: number): "waiting" | "processing" | "completed" {
  if (index === progress) {
    return "processing";
  } else if (index < progress) {
    return "completed";
  } else {
    return "waiting";
  }
}