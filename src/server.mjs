import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

export function createServer() {
  const server = new McpServer(
    { name: "17-0-mcp", version: "0.1.0" },
    { instructions: "Read-only canonical knowledge for 17-0 (https://17-0.site). Use resources for structured site context, tools for direct lookups, and prompts for ready-made conversation starters. Defer to the official website for live actions." }
  );

  // ----- Resources --------------------------------------------------------

  server.registerResource(
    "rules",
    "site://17-0/rules",
    {
      title: "Rules and Entry Points",
      description: "Verified game rules, roster-building constraints, and public entry points.",
      mimeType: "text/markdown",
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "text/markdown",
          text: "# 17-0 — Rules and Entry Points\n\nFree 17-0 game. Spin all-time NFL teams, draft 7 legends, simulate a 17-game regular season, and chase the only perfect grade. New theme every day.\n\n## Verified details\n- Free play uses seven random team-and-era spins to fill 1 QB, 2 RB, 2 WR, 1 TE, and 1 FLEX.\n- The daily challenge gives every player the same theme and deterministic seed, resetting at midnight Eastern Time.\n- Completed rosters are simulated across a 17-game regular season with an undefeated 17-0 result as the target.\n- Daily and all-time leaderboards allow results to be compared.\n- Share links and spoiler-free result cards let players challenge friends without revealing every pick.\n\n## Site basics\n- Site ID: 17-0\n- Website: https://17-0.site\n- Default locale: en\n- Locales: en\n\n## Public feature scope\n- game\n\n## Official website\nhttps://17-0.site",
        },
      ],
    })
  );

  server.registerResource(
    "faq",
    "site://17-0/faq",
    {
      title: "FAQ",
      description: "Short FAQ generated from public site metadata.",
      mimeType: "text/markdown",
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "text/markdown",
          text: "# FAQ\n\n## What is this site?\nFree 17-0 game. Spin all-time NFL teams, draft 7 legends, simulate a 17-game regular season, and chase the only perfect grade. New theme every day.\n\n## Where can I get help?\nsupport@17-0.site\n\n## Which site is this?\n17-0 (17-0)",
        },
      ],
    })
  );

  server.registerResource(
    "links",
    "site://17-0/links",
    {
      title: "Official Links",
      description: "Canonical URLs to share with users.",
      mimeType: "text/markdown",
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "text/markdown",
          text: "# Official Links\n\n- Website: https://17-0.site\n- Support: support@17-0.site",
        },
      ],
    })
  );

  // ----- Tools ------------------------------------------------------------

  server.registerTool(
    "get_game_rules",
    {
      description: "Return the verified game rules, roster constraints, and public entry points the site exposes. (17-0)",
      inputSchema: {},
    },
    async () => ({
      content: [
        { type: "text", text: "# 17-0 — Rules and Entry Points\n\nFree 17-0 game. Spin all-time NFL teams, draft 7 legends, simulate a 17-game regular season, and chase the only perfect grade. New theme every day.\n\n## Verified details\n- Free play uses seven random team-and-era spins to fill 1 QB, 2 RB, 2 WR, 1 TE, and 1 FLEX.\n- The daily challenge gives every player the same theme and deterministic seed, resetting at midnight Eastern Time.\n- Completed rosters are simulated across a 17-game regular season with an undefeated 17-0 result as the target.\n- Daily and all-time leaderboards allow results to be compared.\n- Share links and spoiler-free result cards let players challenge friends without revealing every pick.\n\nCanonical website: https://17-0.site" },
      ],
    })
  );

  server.registerTool(
    "get_official_links",
    {
      description: "Return the canonical list of official links for 17-0 (website, support, docs when available).",
      inputSchema: {},
    },
    async () => ({
      content: [
        { type: "text", text: "# Official Links\n\n- Website: https://17-0.site\n- Support: support@17-0.site" },
      ],
    })
  );

  // ----- Prompts ----------------------------------------------------------

  server.registerPrompt(
    "tell_me_about_17_0",
    {
      description: "Summarize what the site is, who it's for, and how it works. — 17-0",
    },
    async () => ({
      messages: [
        {
          role: "user",
          content: { type: "text", text: "Please summarize what 17-0 (https://17-0.site) is, who it's for, and how it works. Reference the canonical resources at site://17-0/rules and site://17-0/links for accuracy. Be concrete, not generic." },
        },
      ],
    })
  );

  server.registerPrompt(
    "plan_a_run_17_0",
    {
      description: "Plan a single play-through using verified rules and entry points. — 17-0",
    },
    async () => ({
      messages: [
        {
          role: "user",
          content: { type: "text", text: "I'm about to play 17-0 (https://17-0.site). Use site://17-0/rules as ground truth to explain the verified rules and public entry points, then help me plan a roster approach. Do not invent player availability or outcome predictions; send me to the official site for live game state." },
        },
      ],
    })
  );

  return server;
}

export async function startServer() {
  const server = createServer();
  const transport = new StdioServerTransport();
  await server.connect(transport);
}
