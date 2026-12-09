import { mkdirSync, writeFileSync } from "node:fs";

// One-line commit message: deadpan understatement after a "small refactor"
// that quietly touched 214 files. Absurd diff stats, cheerful sign-off,
// zero admission of what actually happened.
const line =
  "small refactor: tidied 214 files (+12,408/−11,973), tests pass, basically the same code :)";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
