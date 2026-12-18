//

import {fromEnv, fromFile, injectEnv} from "multi-env-injector";


injectEnv([{
  kind: "dotenv",
  path: "./variable.env"
}, {
  kind: "keepass",
  group: "FenneseToolkit",
  path: fromEnv("VAULT_DATABASE_PATH"),
  password: fromFile(fromEnv("VAULT_SECRET_PATH"))
}]);

export const ZPDIC_API_KEY = process.env["ZPDIC_API_KEY"] ?? "";
export const ANTHROPIC_API_KEY = process.env["ANTHROPIC_API_KEY"] ?? "";
export const CLAUDE_GLOBAL_SKILL_PATH = process.env["CLAUDE_GLOBAL_SKILL_PATH"] ?? "";
export const GOOGLE_CLIENT_ID = process.env["GOOGLE_CLIENT_ID"] ?? "";
export const GOOGLE_CLIENT_SECRET = process.env["GOOGLE_CLIENT_SECRET"] ?? "";
export const GOOGLE_REFRESH_TOKEN = process.env["GOOGLE_REFRESH_TOKEN"] ?? "";
export const DRIVE_MAIN_SKILL_FOLDER_ID = process.env["DRIVE_MAIN_SKILL_FOLDER_ID"] ?? "";
export const DRIVE_OLDER_SKILL_FOLDER_ID = process.env["DRIVE_OLDER_SKILL_FOLDER_ID"] ?? "";