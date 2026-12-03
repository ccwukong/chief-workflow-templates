# topic-brief

Research a topic on the web, choose the angle, and get a one-page brief with its sources.

## What it does

1. **research**: searches the web and reads sources on the topic, collects the key findings each
   with its URL, and proposes three or four angles a brief could take.
2. **angle** (gate): you choose one angle and can add a note on what to stress or leave out.
3. **brief**: writes a one-page brief (about 500 words) in Markdown from the research findings only:
   a title, a short summary, key points, what is uncertain or disputed, and a numbered source list.

It changes nothing outside the run. The research step reads public web pages; no other service is used.

## Inputs

| Input | Type | Default | Meaning |
|---|---|---|---|
| `topic` | text, required | none | What the brief is about |
| `audience` | text | a general reader | Who will read the brief |

## Requirements

- **Agent CLI:** Claude Code (`agent: claude-code`). The research step searches and reads the web with
  the CLI's own web tools (Claude Code's `WebSearch` and `WebFetch`): since Chief 0.5.2 a step uses the
  tools its agent CLI allows, so they must be allowed in Claude Code itself. The brief step has its tools
  switched off (`tools: none`).
- **MCP servers:** none by default (`mcp: []` on every agent step). For steadier search, add **Brave
  Search** in Chief (Settings › MCP servers › Recommended servers, Chief 0.7 and later) and set the
  research step's `mcp: [brave-search]`.
- **Network:** the research step fetches web pages. The brief step has no tools.
- **Scripts:** none.
- **Time:** the research step may take up to 15 minutes (`timeout: 15m`).

Check the sources in the brief before you rely on it: the agent can misread a page.

## Verified

Last run for real on 2026-12-02 with a pre-release build of Chief 0.5.2 and Claude Code 2.1.326, using the model the template names or the CLI's default. End to end, with the angle gate answered by hand (heat pumps in cold climates). Cost: $1.51, most of it the research step reading web pages.

## How to import

In Chief's Designer, choose **Import**: on the **From templates** tab, pick **topic-brief** under
Research. Its folder is `Research/topic-brief`, and its file is:

```text
https://raw.githubusercontent.com/ccwukong/chief-workflow-templates/main/Research/topic-brief/topic-brief.yaml
```

From the command line:

```sh
chief workflow import https://raw.githubusercontent.com/ccwukong/chief-workflow-templates/main/Research/topic-brief/topic-brief.yaml
```

Importing shows you the workflow; nothing runs until you start it.

## Publisher

- Name: Chief maintainers
- GitHub: @ccwukong
- Contact: [GitHub issues on this repository](https://github.com/ccwukong/chief-workflow-templates/issues)

## Support

Best effort, through [GitHub issues](https://github.com/ccwukong/chief-workflow-templates/issues) on this repository. There is no
SLA and no promise of a reply or a fix within any time. When you report a problem, include your Chief
version, the agent CLI and its version, the step that failed and its error, with any personal data and
secrets removed.

## Use at your own risk

This template runs an agent with access to the services listed under Requirements. Read the workflow
file before you run it: its prompts, the MCP servers each step may use, and what it may change. You run
it at your own discretion and are responsible for what it does with your accounts and data. See
[DISCLAIMER.md](../../DISCLAIMER.md).
