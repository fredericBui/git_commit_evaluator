import fetch from "node-fetch";

const owner = "NOM_DU_PROPRIETAIRE"; // ex: "octocat"
const repo = "NOM_DU_REPO";          // ex: "Hello-World"
const branch = "main";

const validTypes = [
  "build", "ci", "feat", "fix", "perf",
  "refactor", "style", "docs", "test"
];

async function getCommits() {
  let page = 1;
  let score = 0;
  let allCommits = [];

  while (true) {
    const url = `https://api.github.com/repos/${owner}/${repo}/commits?sha=${branch}&per_page=100&page=${page}`;

    const response = await fetch(url, {
      headers: { "User-Agent": "NodeScript" }
    });

    const commits = await response.json();
    if (commits.length === 0) break;

    allCommits.push(...commits);
    page++;
  }

  allCommits.forEach((c, i) => {
    const message = c.commit.message;
    const type = message.split(":")[0].toLowerCase().trim();

    const isValid = validTypes.includes(type);
    if (isValid) score++;

    console.log(
      `${i + 1} - ${message} | Type: ${type} | +${isValid ? 1 : 0} point`
    );
  });

  console.log(`\nScore final : ${score}`);
}

getCommits().catch(console.error);
