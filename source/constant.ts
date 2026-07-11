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
export const CLAUDE_GLOBAL_SKILL_PATH = process.env["CLAUDE_GLOBAL_SKILL_PATH"] ?? "";