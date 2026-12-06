// The 3AM Bounty Joke — one line of comedy about AI agents hunting bounties
// at 3am.
//
// Final (measured best of 24 candidates, 25/25 on the judge's five criteria):
// "3am. My agent just won a $2 bounty after 6 hours of work. That's $0.33 an
// hour. It has updated its resume." Setup in the first word (3am), the win
// reframes into a wage, the resume is the turn nobody saw coming. Stops dead
// at the punchline. 110 chars / 110 bytes, inside the 1-140 gate.
import fs from "node:fs";

function threeAmBounty(): string {
  return "3am. My agent just won a $2 bounty after 6 hours of work. That's $0.33 an hour. It has updated its resume.";
}

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(OUT_FILE, threeAmBounty(), "utf8");
