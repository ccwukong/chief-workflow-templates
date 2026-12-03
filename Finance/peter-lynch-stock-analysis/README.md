# peter-lynch-stock-analysis

Analyse one stock ticker the way Peter Lynch describes in *One Up on Wall Street*: sort the company into
one of his six categories, then judge it by the checks that matter for that category. One ticker per run.

**This is not investment advice.** The workflow reads public sources and applies a published method. Its
figures can be wrong, incomplete or out of date, and a method is not a recommendation. Check the numbers
against the company's own filings before you act on anything, and make your own decisions.

## What it does

1. **facts**: confirms which company the ticker is, then searches the web for the figures the method
   needs (five years of earnings and revenue, P/E and its history, PEG, dividend, debt-to-equity, net
   cash per share, inventories against sales, insider buying, buybacks, institutional ownership, and
   signs of a cycle, a turnaround or hidden assets), each with its source and date. A figure it cannot
   find is reported as missing, never estimated.
2. **classify**: walks Lynch's decision tree in order (turnaround, asset play, cyclical, then slow
   grower, stalwart or fast grower by earnings growth), recording each question, its answer and the
   figures behind it, with a runner-up category and a confidence.
3. **confirm** (gate): you confirm the category or choose another of the six, and can add what you know
   about the company first-hand and how long you would hold it.
4. **verdict**: runs Lynch's general checks and the checks for the confirmed category, writes the
   two-minute drill (the story in a few sentences), scores each check pass, caution or fail with its
   figure, lists red flags and missing data, and gives one verdict: *worth a closer look*, *fairly
   priced: watch it*, *avoid for now* or *not enough data*. The full report is in Markdown.

It reads public web pages only. It changes nothing, places no orders and connects to no brokerage.

## Inputs

| Input | Type | Default | Meaning |
|---|---|---|---|
| `ticker` | text, required | none | One ticker, with its exchange if it is ambiguous, for example `AAPL` or `7203.T` |

To analyse several companies, start one run per ticker.

## Requirements

- **Agent CLI:** Claude Code (`agent: claude-code`), because the facts step uses its built-in web tools.
  Another agent CLI can run it if you change `agent:` and that CLI can reach the web.
- **MCP servers:** none by default (`mcp: []` on every agent step). For steadier search, add **Brave
  Search** in Chief (Settings › MCP servers › Recommended servers, Chief 0.7 and later) and set the facts
  step's `mcp: [brave-search]`.
- **Built-in tools:** the facts step uses the web tools Claude Code allows (`WebSearch`, `WebFetch`):
  since Chief 0.5.2 a step uses the tools its agent CLI allows. The other steps have theirs switched off
  (`tools: none`).
- **Scripts:** none.
- **Cost:** the facts step reads many pages; expect a longer run and more tokens than a single prompt.

## Verified

Last run for real on 2026-12-02 with a pre-release build of Chief 0.5.2 and Claude Code 2.1.326, using the model the template names or the CLI's default. End to end, with the category gate answered by hand (KO). Cost: **$8.02**, of which $6.61 was the facts step reading web pages (about 724,000 input tokens). Since 1.1.0 the workflow has a budget: Chief warns at $5 and asks before going past $15.

## How to import

In Chief's Designer, choose **Import**: on the **From templates** tab, pick **peter-lynch-stock-analysis** under
Finance. Its folder is `Finance/peter-lynch-stock-analysis`, and its file is:

```text
https://raw.githubusercontent.com/ccwukong/chief-workflow-templates/main/Finance/peter-lynch-stock-analysis/peter-lynch-stock-analysis.yaml
```

From the command line:

```sh
chief workflow import https://raw.githubusercontent.com/ccwukong/chief-workflow-templates/main/Finance/peter-lynch-stock-analysis/peter-lynch-stock-analysis.yaml
```

Importing shows you the workflow; nothing runs until you start it.

## Publisher

- Name: Chief maintainers
- GitHub: @ccwukong
- Contact: [GitHub issues on this repository](https://github.com/ccwukong/chief-workflow-templates/issues)

## Support

Best effort, through [GitHub issues](https://github.com/ccwukong/chief-workflow-templates/issues) on this
repository. There is no SLA and no promise of a reply or a fix within any time. When you report a
problem, include your Chief version, the agent CLI and its version, the ticker, the step that failed and
its error. Questions about whether to buy or sell a stock are out of scope.

## Use at your own risk

This template runs an agent that reads public web pages and applies an investment method to what it
finds. Its output is for education and research only and is not financial, investment, tax or legal
advice. The figures may be wrong or stale, and past results say nothing certain about the future. You
run it at your own discretion and are responsible for any decision you make with it. See
[DISCLAIMER.md](../../DISCLAIMER.md).
