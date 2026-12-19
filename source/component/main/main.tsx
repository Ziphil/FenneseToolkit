//

import {Box, Spacer, Text, useInput, useWindowSize} from "ink";
import {ComponentType, ReactElement, createElement, useCallback, useState} from "react";
import {updateDictionaryFromZpdic} from "../../function/fetch";
import {useDictionary} from "../../hook/dictionary";
import {GenerateExampleProposalsPane} from "../generate-example-proposals-pane";
import {ScrollableBox} from "../scrollable-box";
import {UploadSkillPane} from "../upload-skill-pane";
import {MainItem} from "./main-item";


export const Main = function (
): ReactElement {

  const dictionary = useDictionary();
  const {rows: rowCount} = useWindowSize();

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [activeSpec, setActiveSpec] = useState<ActiveSpec | null>(null);

  const handleComplete = useCallback(function (): void {
    setActiveSpec(null);
  }, []);

  useInput((input, key) => {
    if (activeSpec === null) {
      if (key.upArrow) {
        setSelectedIndex((index) => (index - 1 + (COMMANDS.length + 1)) % (COMMANDS.length + 1));
      } else if (key.downArrow) {
        setSelectedIndex((index) => (index + 1 + (COMMANDS.length + 1)) % (COMMANDS.length + 1));
      } else if (key.return) {
        if (selectedIndex !== COMMANDS.length) {
          const key = Date.now().toString();
          setActiveSpec({index: selectedIndex, key});
        } else {
          updateDictionaryFromZpdic();
        }
      }
    }
  });

  useInput((input, key) => {
    if (key.escape) {
      if (activeSpec !== null) {
        setActiveSpec(null);
      } else {
        process.exit(0);
      }
    }
  });

  return (
    <>
      <Box height={rowCount - 1} flexDirection="row">
        <Box paddingX={1} flexDirection="column" borderStyle="single" borderColor="gray" flexGrow={0} flexShrink={0}>
          {COMMANDS.map((command, index) => (
            <MainItem key={command.name} selected={selectedIndex === index}>
              {command.title}
            </MainItem>
          ))}
          <Spacer/>
          <MainItem selected={selectedIndex === COMMANDS.length}>
            辞書の再取得
          </MainItem>
        </Box>
        <Box paddingX={1} flexDirection="column" borderStyle="single" borderColor={(activeSpec === null) ? "gray" : "whiteBright"} flexGrow={1} flexShrink={1}>
          {(activeSpec !== null) ? (
            <ScrollableBox key={activeSpec.key}>
              {createElement(COMMANDS[activeSpec.index].component, {onComplete: handleComplete})}
            </ScrollableBox>
          ) : null}
        </Box>
      </Box>
      <Box paddingX={1} columnGap={1} flexDirection="row">
        <Text dimColor={true}>{dictionary.words.length} 語基</Text>
        <Text dimColor={true}>·</Text>
        <Text dimColor={true}>{dictionary.roots.length} 語根</Text>
      </Box>
    </>
  );

};


const COMMANDS = [{
  name: "generateExampleProposals",
  title: "例文サジェスト",
  component: GenerateExampleProposalsPane
}, {
  name: "checkConsistency",
  title: "整合性チェック",
  component: Box
}, {
  name: "uploadSkill",
  title: "Claude スキルの更新",
  component: UploadSkillPane
}] as Array<Command>;

type Command = {
  name: string,
  title: string,
  component: ComponentType<{onComplete: () => void}>
};

type ActiveSpec = {
  index: number,
  key: string
};
