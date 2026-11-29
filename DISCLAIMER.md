# Disclaimer

This is a plain statement of how this repository works and who is responsible for what. It is not
legal advice.

## Templates are provided as they are

The templates here are submitted by the community. They are provided as they are, without any
warranty, under the [Apache License 2.0](LICENSE). Sections 7 and 8 of that license (Disclaimer of
Warranty, Limitation of Liability) apply to every template.

## Review is not an audit

Every template is reviewed by a maintainer before it is merged. That review checks that the template
follows the [submission standards](CONTRIBUTING.md) and imports into Chief. It is not a security audit,
a legal review, or a guarantee that the template is correct, safe, or fit for your purpose. A template
that worked when it was merged can stop working, or behave differently, when Chief, an agent CLI, a
model, or a connected service changes.

## You are responsible for running it

A template tells an agent what to do with the accounts and services you connect to it. Depending on
the template, that can include reading your messages, files, and tickets, posting or changing things
in those services, running scripts on your computer, and spending money on model usage.

Using a template is your own decision and your own responsibility, including any legal
responsibility. That covers what the template does with your accounts and data, whether that is
allowed by your employer, by the terms of the services involved, and by the law where you are, and
the cost of running it.

The maintainers and the publishers of the templates are not responsible for any damage, data loss,
cost, or legal issue that comes from using a template.

## Read a template before you run it

Before you run a template, read:

- its workflow file: every prompt, and what each step is told it may change;
- the MCP servers and services each step may use (`mcp:` on each step);
- any script it runs, and the access that script asks for (`sandbox:`);
- its README, for what it needs and what it may change.

Chief shows you a workflow when you import it and stops at the gates in it, but it cannot tell whether
a template does what its README says. If a template asks for more access than its purpose needs, do
not run it, and open an issue.

## Reporting a problem

If a template is broken, misleading, or harmful, open an issue on this repository. For a template that
could cause harm, say so in the title so a maintainer can look at it first.
