# trip-planner

Plan a short trip: brainstorm highlights for a destination, pick your favourites, and get a
day-by-day itinerary. This is the sample workflow Chief creates on first launch.

## What it does

1. **brainstorm**: proposes five highlights for the trip, each with the area, why it stands out and
   the best time of day.
2. **choose** (gate): you tick the highlights to keep and can add must-visit spots, your preferred
   pace or dietary notes.
3. **itinerary**: writes a day-by-day plan in Markdown (morning, afternoon, evening) around what you
   picked, with a one-line summary.

It reads and changes nothing outside the run: no connected services and no built-in tools.

## Inputs

| Input | Type | Default | Meaning |
|---|---|---|---|
| `destination` | text, required | none | City or region to visit, for example Kyoto, Japan |
| `days` | number | 3 | How many days to plan for |
| `vibe` | choose one | `food-and-culture` | `food-and-culture`, `outdoors-and-nature` or `relaxed-and-slow` |

## Requirements

- **Agent CLI:** any CLI Chief supports. The workflow does not set `agent:`, so your default agent CLI
  in Chief's Settings runs it.
- **MCP servers:** none (`mcp: []` on every agent step).
- **Built-in tools:** none (`tools: none`). The highlights come from the model's own knowledge, so
  check opening times, prices and bookings yourself.
- **Scripts:** none.

## Verified

Last run for real on 2026-12-02 with a pre-release build of Chief 0.5.2 and Claude Code 2.1.326, using the model the template names or the CLI's default. End to end: every step, with the gate answered by hand (Lisbon, 2 days). Cost: $0.50.

## How to import

In Chief's Designer, choose **Import**, then:

- **Chief 0.4.6 and later:** on the **From templates** tab, type the folder:

  ```text
  Lifestyle/trip-planner
  ```

- **Chief 0.4.5:** paste this link and press **Fetch**:

  ```text
  https://raw.githubusercontent.com/ccwukong/chief-workflow-templates/main/Lifestyle/trip-planner/trip-planner.yaml
  ```

From the command line:

```sh
chief workflow import https://raw.githubusercontent.com/ccwukong/chief-workflow-templates/main/Lifestyle/trip-planner/trip-planner.yaml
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
