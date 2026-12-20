/* eslint-disable @typescript-eslint/naming-convention */

import {ZPDIC_API_KEY} from "../constant/env";
import {ExampleProposal, ExampleProposalSource} from "./generate-example-proposals";


export async function uploadExampleProposal(proposal: ExampleProposal, source: ExampleProposalSource): Promise<void> {
  const payloadExample = {
    sentence: "(翻訳予定)",
    translation: proposal.japanese,
    supplement: `[EN] ${proposal.english}\n[ES] ${proposal.spanish}`,
    words: [{number: source.word.number}]
  };
  const response = await fetch("https://zpdic.ziphil.com/api/v1/dictionary/fennese/example", {
    method: "POST",
    headers: {"X-Api-Key": ZPDIC_API_KEY, "Content-Type": "application/json"},
    body: JSON.stringify({example: payloadExample})
  });
  if (response.ok) {
    const body = await response.json();
  } else {
    const body = await response.text();
    throw new Error(`Failed to upload example to ZpDIC API (status: ${response.status}, body: ${body})`);
  }
}
