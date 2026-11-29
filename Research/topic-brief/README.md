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

- **Agent CLI:** Claude Code (`agent: claude-code`). The research step allows only Claude Code's
  built-in `WebSearch` and `WebFetch` tools (`tools: [WebSearch, WebFetch]`). On another CLI a tool list
  does not mean the same thing (for Codex it allows writing in the workspace), so check
  [Chief's adapter notes](https://github.com/ccwukong/chief/blob/main/docs/workflow-guide.md#agent-clis)
  before you change `agent:`.
- **MCP servers:** none (`mcp: []` on every agent step).
- **Network:** the research step fetches web pages. The brief step has no tools.
- **Scripts:** none.
- **Time:** the research step may take up to 15 minutes (`timeout: 15m`).

Check the sources in the brief before you rely on it: the agent can misread a page.

## How to import

In the Chief Designer, choose **Import**, then paste this link:

```text
https://raw.githubusercontent.com/ccwukong/chief-workflow-templates/main/Research/topic-brief/topic-brief.yaml
```

or download [`topic-brief.yaml`](topic-brief.yaml) and choose the file from disk. The GitHub page link
(`https://github.com/ccwukong/chief-workflow-templates/blob/main/Research/topic-brief/topic-brief.yaml`) works too; Chief converts it to the raw file.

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
