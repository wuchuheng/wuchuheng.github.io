const { execFileSync } = require("node:child_process");

module.exports = ({ siteDir }) => ({
  name: "home-notes",
  allContentLoaded({ allContent, actions }) {
    const { docs } =
      allContent["docusaurus-plugin-content-docs"].default.loadedVersions[0];
    const byPath = new Map(
      docs.map((doc) => [doc.source.slice("@site/".length), doc])
    );
    // One newest-first history scan keeps dates consistent in dev and production.
    const history = execFileSync(
      "git",
      [
        "-c",
        "core.quotePath=false",
        "log",
        "--format=%cs",
        "--name-only",
        "--",
        "docs",
      ],
      { cwd: siteDir, encoding: "utf8" }
    );

    const groups = {
      All: [],
      Web: [],
      Linux: [],
      Git: [],
      Rust: [],
      Java: [],
    };
    let date;
    for (const line of history.split("\n")) {
      if (!line) continue;
      if (!line.startsWith("docs/")) {
        date = line;
        continue;
      }
      const doc = byPath.get(line);
      if (!doc || doc.id === "intro") continue;
      byPath.delete(line);
      const topic = doc.id.includes("/")
        ? doc.id.split("/")[0].replace(/^Web相关$/, "Web")
        : "Resources";
      const note = {
        title: doc.title.replace(/^\d+[.、\s]+/, ""),
        path: doc.permalink,
        topic,
        date,
      };
      if (groups.All.length < 5) groups.All.push(note);
      if (groups[topic]?.length < 5) groups[topic].push(note);
    }
    actions.setGlobalData(groups);
  },
});
