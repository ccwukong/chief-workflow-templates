# study-plan

Turn a topic and a number of weeks into a study plan, approve it or ask for changes, then get a short
self-quiz on the first week.

## What it does

1. **plan**: writes a week-by-week plan for the topic that fits your level and the hours you have:
   a focus per week, learning goals, activities, and how to tell you are ready to move on.
2. **review** (gate): shows the plan. Answer `keep` to accept it, or `change` and say what to change.
3. **final**: applies your changes (or keeps the plan as it is) and returns the final plan in
   Markdown, with a line saying what changed.
4. **quiz**: writes five questions on the first week's material, with the answers in a separate
   section after them.

It reads and changes nothing outside the run: no connected services and no built-in tools.

## Inputs

| Input | Type | Default | Meaning |
|---|---|---|---|
| `topic` | text, required | none | What you want to learn |
| `weeks` | number | 4 | How many weeks the plan covers |
| `hours-per-week` | number | 5 | Time you can give it each week |
| `level` | choose one | `beginner` | `beginner`, `intermediate` or `advanced` |
| `goal` | long text | a solid working grasp of the fundamentals | What you want to be able to do at the end, or the exam you are preparing for |

## Requirements

- **Agent CLI:** any CLI Chief supports. The workflow does not set `agent:`, so your default agent CLI
  in Chief's Settings runs it.
- **MCP servers:** none (`mcp: []` on every agent step).
- **Built-in tools:** none (`tools: none`). The plan recommends kinds of resources, not links, because
  the agent cannot check them.
- **Scripts:** none.

## Verified

Last run for real on 2026-12-02 with a pre-release build of Chief 0.5.2 and Claude Code 2.1.326, using the model the template names or the CLI's default. End to end, including the **change** answer at the review gate (SQL window functions, 2 weeks). Cost: $0.57.

## How to import

In Chief's Designer, choose **Import**, then:

- **Chief 0.4.6 and later:** on the **From templates** tab, type the folder:

  ```text
  Education/study-plan
  ```

- **Chief 0.4.5:** paste this link and press **Fetch**:

  ```text
  https://raw.githubusercontent.com/ccwukong/chief-workflow-templates/main/Education/study-plan/study-plan.yaml
  ```

From the command line:

```sh
chief workflow import https://raw.githubusercontent.com/ccwukong/chief-workflow-templates/main/Education/study-plan/study-plan.yaml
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
