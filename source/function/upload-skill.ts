/* eslint-disable @typescript-eslint/naming-convention, camelcase, quote-props */

import {auth, drive} from "@googleapis/drive";
import {createReadStream} from "fs";
import {Dictionary} from "ogorasso";
import {NewHairianDate} from "talqis";
import {DRIVE_MAIN_SKILL_FOLDER_ID, DRIVE_OLDER_SKILL_FOLDER_ID, GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_REFRESH_TOKEN} from "../constant/env";
import {SKILL_NAME, SKILL_OUTPUT_PATH} from "../constant/setting";
import {getDictionary} from "../hook/dictionary";


export async function uploadSkill(): Promise<void> {
  const driveClient = createDriveClient();
  const previousFiles = await fetchPreviousSkillFiles(driveClient);
  await uploadSkillFile(driveClient);
  for (const previousFile of previousFiles) {
    await moveOldSkillFile(driveClient, previousFile);
  }
}

function createDriveClient(): DriveClient {
  const authClient = new auth.OAuth2(GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET);
  authClient.setCredentials({"refresh_token": GOOGLE_REFRESH_TOKEN});
  const driveClient = drive({version: "v3", auth: authClient});
  return driveClient;
}

async function fetchPreviousSkillFiles(client: DriveClient): Promise<Array<DriveFile>> {
  const response = await client.files.list({
    q: `'${DRIVE_MAIN_SKILL_FOLDER_ID}' in parents and trashed = false`,
    fields: "files(id, name)"
  });
  const files = response.data.files ?? [];
  const skillFiles = files.map((file) => ({id: file.id ?? "", name: file.name ?? ""})).filter((file) => file.id !== "" && file.name.endsWith(".skill"));
  return skillFiles;
}

async function uploadSkillFile(client: DriveClient): Promise<void> {
  const fileName = await getSuffixedSkillFileName();
  await client.files.create({
    requestBody: {name: fileName, parents: [DRIVE_MAIN_SKILL_FOLDER_ID]},
    media: {mimeType: "application/zip", body: createReadStream(SKILL_OUTPUT_PATH)}
  });
  console.log(`[upload] uploaded skill file: ${fileName}`);
}

async function moveOldSkillFile(client: DriveClient, file: DriveFile): Promise<void> {
  await client.files.update({
    fileId: file.id,
    addParents: DRIVE_OLDER_SKILL_FOLDER_ID,
    removeParents: DRIVE_MAIN_SKILL_FOLDER_ID
  });
  console.log(`[upload] moved old skill file: ${file.name}`);
}

type DriveFile = {id: string, name: string};
type DriveClient = ReturnType<typeof drive>;

async function getSuffixedSkillFileName(): Promise<string> {
  const dictionary = await getDictionary();
  const fileSuffix = getFileSuffix(dictionary);
  return `${SKILL_NAME}${fileSuffix}.skill`;
}

function getFileSuffix(dictionary: Dictionary): string {
  const hairia = NewHairianDate.current().getHairia();
  return `-h${hairia}-w${dictionary.words.length}`;
}
