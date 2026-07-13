/* eslint-disable @typescript-eslint/naming-convention, camelcase, quote-props */

import {auth, drive} from "@googleapis/drive";
import {createReadStream} from "fs";
import fs from "fs/promises";
import path from "path";
import {DRIVE_MAIN_SKILL_FOLDER_ID, DRIVE_OLDER_SKILL_FOLDER_ID, GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_REFRESH_TOKEN} from "../constant";
import {SKILL_OUTPUT_DIRECTORY, execute as executeSkill} from "./skill";


export type UploadOptions = {
  skill: boolean,
  fetch: boolean
};

export async function execute(options: UploadOptions): Promise<void> {
  if (options.skill) {
    await executeSkill({fetch: options.fetch});
  }
  const skillFilePath = await findLatestSkillFilePath();
  const driveClient = createDriveClient();
  const previousFiles = await fetchPreviousSkillFiles(driveClient);
  await uploadSkillFile(driveClient, skillFilePath);
  for (const previousFile of previousFiles) {
    await moveSkillFileToOlder(driveClient, previousFile);
  }
  console.log("[upload] done");
}

function createDriveClient(): DriveClient {
  const authClient = new auth.OAuth2(GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET);
  authClient.setCredentials({"refresh_token": GOOGLE_REFRESH_TOKEN});
  const driveClient = drive({version: "v3", auth: authClient});
  return driveClient;
}

async function findLatestSkillFilePath(): Promise<string> {
  const fileNames = await fs.readdir(SKILL_OUTPUT_DIRECTORY);
  const skillFileNames = fileNames.filter((fileName) => fileName.endsWith(".skill"));
  const skillFileStats = await Promise.all(skillFileNames.map(async (fileName) => {
    const stat = await fs.stat(path.join(SKILL_OUTPUT_DIRECTORY, fileName));
    return {fileName, modifiedTime: stat.mtimeMs};
  }));
  skillFileStats.sort((firstStat, secondStat) => secondStat.modifiedTime - firstStat.modifiedTime);
  if (skillFileStats.length > 0) {
    return path.join(SKILL_OUTPUT_DIRECTORY, skillFileStats[0].fileName);
  } else {
    throw new Error(`No skill file found in '${SKILL_OUTPUT_DIRECTORY}'`);
  }
}

async function fetchPreviousSkillFiles(driveClient: DriveClient): Promise<Array<DriveFile>> {
  const response = await driveClient.files.list({
    q: `'${DRIVE_MAIN_SKILL_FOLDER_ID}' in parents and trashed = false`,
    fields: "files(id, name)"
  });
  const files = response.data.files ?? [];
  const skillFiles = files.map((file) => ({id: file.id ?? "", name: file.name ?? ""})).filter((file) => file.id !== "" && file.name.endsWith(".skill"));
  return skillFiles;
}

async function uploadSkillFile(driveClient: DriveClient, skillFilePath: string): Promise<void> {
  const fileName = path.basename(skillFilePath);
  await driveClient.files.create({
    requestBody: {name: fileName, parents: [DRIVE_MAIN_SKILL_FOLDER_ID]},
    media: {mimeType: "application/zip", body: createReadStream(skillFilePath)}
  });
  console.log(`[upload] uploaded skill file: ${fileName}`);
}

async function moveSkillFileToOlder(driveClient: DriveClient, file: DriveFile): Promise<void> {
  await driveClient.files.update({
    fileId: file.id,
    addParents: DRIVE_OLDER_SKILL_FOLDER_ID,
    removeParents: DRIVE_MAIN_SKILL_FOLDER_ID
  });
  console.log(`[upload] moved previous skill file to older: ${file.name}`);
}

type DriveFile = {id: string, name: string};
type DriveClient = ReturnType<typeof drive>;