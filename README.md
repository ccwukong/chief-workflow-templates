# Chief workflow templates

Ready-made workflows for [Chief](https://github.com/ccwukong/chief), a local workflow runner
([runchief.dev](https://runchief.dev)). A Chief workflow is a YAML file of steps: agent steps run by an
agent CLI such as Claude Code, gates where you answer, scripts, and steps that repeat over a list.

Each template is a folder with the workflow file, a README that says what it does and what it needs,
and a changelog. Anyone can submit a template; every submission is a pull request that a maintainer
reviews before it is merged. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Before you run a template

Templates are written by the community. **Read a template before you run it**: its prompts, any
scripts, and the services it connects to. Running a template is your own decision and your own
responsibility, including any legal responsibility. The maintainers are not responsible for any
damage, data loss, cost, or legal issue that comes from using a template. A maintainer's review checks
a template against the submission standards; it is not an audit and not a guarantee that the template
is safe or correct.

Read the full [DISCLAIMER.md](DISCLAIMER.md) before you use these templates.

## Templates

| Category | Template | What it does |
|---|---|---|
| Productivity | [daily-slack](Productivity/daily-slack/) | Summarise the last day of Slack, pick what to act on, do it with your approval, collect feedback. |
| Lifestyle | [trip-planner](Lifestyle/trip-planner/) | Brainstorm trip highlights, pick your favourites, and get a day-by-day itinerary. |
| Education | [study-plan](Education/study-plan/) | Write a week-by-week study plan, approve or change it, then take a short self-quiz on week one. |
| Engineering | [daily-github](Engineering/daily-github/) | Review requests and mentions on GitHub, then act on the ones you pick. |
| Engineering | [daily-jira](Engineering/daily-jira/) | Jira tickets assigned to you or waiting on you, then act on the ones you pick. |
| Engineering | [feature-to-jira](Engineering/feature-to-jira/) | Review one feature's requirements with their author until signed off, then plan it in Jira as an epic, stories and subtasks, revise with the team, and estimate. |
| Research | [topic-brief](Research/topic-brief/) | Research a topic on the web, choose the angle, and get a one-page brief with sources. |
| Finance | [peter-lynch-stock-analysis](Finance/peter-lynch-stock-analysis/) | Analyse one stock ticker with Peter Lynch's six categories and checklists, and get a verdict with the evidence behind it. |

Each category folder also has its own list: [Productivity](Productivity/), [Lifestyle](Lifestyle/),
[Education](Education/), [Engineering](Engineering/), [Research](Research/), [Finance](Finance/).

## Use a template in Chief

Every template's workflow file is at `<Category>/<name>/<name>.yaml`. Its link is:

```text
https://raw.githubusercontent.com/ccwukong/chief-workflow-templates/main/<Category>/<name>/<name>.yaml
```

for example
`https://raw.githubusercontent.com/ccwukong/chief-workflow-templates/main/Lifestyle/trip-planner/trip-planner.yaml`.
The link of the file's page on GitHub
(`https://github.com/ccwukong/chief-workflow-templates/blob/main/<Category>/<name>/<name>.yaml`) works
too; Chief converts it to the raw file.

**In Chief:** open **Workflows › Design** and choose **Import**. The dialog lists every template here by
category: pick one and load it. (Chief 0.4.6 to 0.5.0: type the template's folder, for example
`Education/study-plan`. Chief 0.4.5: paste the template's file link and press **Fetch**.) The workflow
opens on the canvas for you to read before you save or run it.

The list Chief shows is [index.json](index.json), generated from the template folders by `npm run index`.

**From the command line:**

```sh
chief workflow import <link-or-file>
```

Then, before the first run:

1. Read the template's README, under **Requirements**, for the agent CLI and the MCP servers it needs.
   `chief mcp list --workflow <name>` shows which servers your agent CLI has for the workflow's folder.
2. Fill in its inputs on the Run form, or give them with `chief run <name> --input key=value`.

A template you import is your own copy. Change it as you like; it does not update when the template
here changes. Each template's CHANGELOG.md says what changed between versions.

## Recommended MCP servers

[`mcp-presets.json`](mcp-presets.json) is the short list Chief shows under Settings › MCP servers ›
**Recommended servers** (Chief 0.7 and later): Brave Search, Chrome DevTools, GitHub and Fetch. Each preset
is data — the command and arguments, or the URL, and the values a person fills in, such as an API key.
Chief never writes an agent CLI's configuration: it runs that CLI's own `mcp add` with these values, and a
CLI without one gets a snippet for its own file. Because Chief reads the list from here, changing a preset
needs no Chief release. `npm run validate` checks every field the way Chief does.

## Submit a template

Read [CONTRIBUTING.md](CONTRIBUTING.md) for the standards a template must meet, then open a pull
request with one template in it. `npm ci && npm run validate` runs the same checks as CI.

## License

[Apache License 2.0](LICENSE). Templates submitted to this repository are contributed under the same
license.
