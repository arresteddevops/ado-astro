---
title: The Pipeline Tax with Dan Manges
description: "Dan Manges, co-founder and CEO of RWX, joins Matty to look at CI pipelines with a critical eye. They get into quarantining flaky tests and graph-based execution with content-based caching, and what a slow pipeline does to the habits of the people waiting on it."
date: 2027-02-17T06:00:00.000Z
publishDate: 2027-02-17T06:00:00.000Z
episodeNumber: "219"
podcastFile: arrested-devops-podcast-episode219.mp3
podcastDuration: "00:30:14"
podcastBytes: 14522197
episodeImage: episode-img/pipeline-tax.jpg
episodeBanner: episode-img/pipeline-tax-banner.jpg
images: []
guests:
  - person: dmanges
    snapshot: dmanges
hosts:
  - mstratton
sponsors: []
aliases:
  - /219
  - /pipelinetax
youtube: _UQoVkTmYBo
transcript: pipeline-tax
explicit: "no"
---
## From Thoughtworks to Braintree to Root

Dan's career has been a long run of developer tools and engineering productivity. Dan started as a consultant at [Thoughtworks](https://www.thoughtworks.com/), "the company that wrote the book on continuous integration," which even had its own CI platform for a while, [CruiseControl](https://cruisecontrol.sourceforge.net/). Matty used it. From there Dan spent a bit over a decade as CTO of two fast-growing startups: [Braintree](https://www.braintreepayments.com/), which acquired Venmo and was then acquired by PayPal, and [Root](https://www.joinroot.com/), the car insurance company that launched in 2016 and went public in 2020.

Keeping velocity high while the teams scaled was the constant, and it didn't always scale as well as Dan hoped. Google had Blaze, which inspired [Bazel](https://bazel.build/), and there were plenty of other good ideas around, but nothing packaged as a platform an ordinary engineering organization could adopt. That gap is [RWX](https://www.rwx.com/), which Dan describes as a CI/CD platform taking a more agent-native approach to continuous integration. Matty takes a detour to credit Chris Read, who co-wrote the original paper, ["The Deployment Production Line"](https://dannorth.net/docs/deployment-production-line.pdf), behind the continuous delivery book but didn't write the book, and to note that Chris is the kind of person who drops that fact as a buried lead.

## Scared to Release, Confident to Ship

The best engineering organizations, Dan says, have adopted continuous delivery, and part of what that does is force a test suite good enough that a green build means you can ship. Feature flags, gradual rollouts and canaries all help manage risk, but regression testing is the primary mechanism. Dan has watched teams go from being scared to release to being confident, and calls that the main thing a healthy CI pipeline provides.

[ClickFunnels](https://www.clickfunnels.com/) was one of RWX's earliest customers. New engineering leadership took over a multi-day manual release process, with manual QA, gates and promotion between environments, and worked it down to shipping several times a day.

## Quarantine Is Not the Same as Skip

Matty brings the cynic's question: normalization of deviance. The tests are flaky, so it's sometimes red, and the team moves on. Dan says RWX focused on this early, with flaky test detection, parallelization of test suites and analytics on which tests flake most often. The feature Matty keeps coming back to is quarantine. A quarantined test still runs and is allowed to fail, and if only a quarantined test fails, the build still goes green. That beats marking a test pending, opening a PR, and having everyone rebase on top of it.

Matty worries it becomes one more thing everyone skipped. Dan agrees it's a tool that takes good judgment. RWX doesn't time-box quarantines today, but a team could, and because the test keeps running you can notice when it goes from flaky to failing. The same instinct drives retrying only the failed tests. Matty has lived the alternative: a job with a thousand tests, one fails, you click retry failed job on [GitHub Actions](https://github.com/features/actions) and "I'll be back in half an hour." Then a different test flakes on the second run, because everything that passed the first time got retried too.

Matty also notes, with some amusement, that the coding agent Matty uses comes up with all the same excuses human developers do. The test failed, but it didn't touch that stuff. "Everything ran fine this morning."

## Redundancy, Twice Over

Dan's own complaint as an engineer was waiting on CI for work that had nothing to do with the change, with a fleet of virtual machines spun up to run automation unrelated to a one-line edit. RWX is built around graph-based execution and content-based caching, and Dan says together they eliminate redundancy in two forms. Within a run, the legacy model splits a pipeline into jobs that each get their own VM, and every one repeats the same setup. In a graph, setup runs once, however far the pipeline fans out. Between runs, content-based caching looks at the command and the contents of the source files and returns a cache hit when it has seen both before.

Dan has seen the hand-built alternative, a cache key with a "v17" suffix because the cache got messed up and somebody keeps bumping it. Manual keys hash the files the author remembered to include, while every other file is still on disk and can change the outcome. That's how you get a false positive, a cache hit that shouldn't have happened, and a build that breaks on someone else later. RWX only exposes the files named in the cache to the task and removes the rest from disk.

Matty isn't ready to let that go. He remembers freezing deploys during A/B tests at apartments.com, and people insisting their change wouldn't affect behavior. "If you know everything about people's behavior, why do we have to run an A/B test?" Dan agrees, and says the goal is to avoid false negatives and false positives alike: no running what you don't need, and especially no skipping what you do.

## Four Cycles an Hour, or Twelve

Matty asks whether a slow pipeline pushes teams to batch changes, and whether that's a tooling problem or a habit. Dan says teams didn't prioritize fast CI because the PR was going to wait days for a peer's review anyway, so five minutes or thirty didn't register. As teams merge faster, it does. "Four cycles per hour versus 12 cycles per hour" is the difference between a 15-minute and a five-minute pipeline.

Matty has the version from that person's own desk: four PRs in flight with agents, one merges, the rest need a rebase, and the pipeline in question takes 15 to 18 minutes. The temptation is "it probably didn't touch the same files," and the agent will say the same thing. Matty has taught those agents to be cynical and assume everything is terrible, which makes every run take longer.

## Every Step Is Its Own Atom

Asked where graph-based CI doesn't fit, Dan says it has worked across a wide range of codebases, and RWX was deliberately built to be language-agnostic. The only real requirement is a change in the unit of execution. In a traditional pipeline, "the job is the atomic unit of execution," so when step 12 fails, a retry repeats steps one through eleven. In a graph, every step runs atomically and its state change is saved. The catch is that steps can't be stateful. You can't spin up a background process in one step and have the next five use it. Anything like that gets rolled into a single execution. Git clone, system packages, Docker containers and volumes, database prep and package installs can all be defined once and used as dependencies.

The ergonomic payoff, Dan says, is that you stop thinking about parallelization. In the old model every addition raises the question of whether to make a new job and paste all the setup into it, or tack the work onto an existing one. In a graph you define what you want to run and what depends on what, and it runs with maximum parallelism.

## Let the Robot Do the Migration

Matty asks whether you can eat this elephant in bites, and Dan's answer turns to agents. Fixing a flaky test is high value but small, and a day of engineering time is hard to justify, which makes it a good job for an agent chipping away while a person does something else. CI migrations used to be daunting, something RWX did by hand for teams, and now agents can "pretty much just one-shot it." Dan credits a CLI-first approach, instead of Git-first, for tightening the loop: an agent can run, validate its changes and keep going until it's green.

Matty asks, a little for himself, whether there's a way to evaluate RWX without committing. Dan says RWX is a hosted platform, and that the techniques are bigger than any one product. "Graph-based execution, CLI-first interfaces, and content-based caching are just a more ergonomic, performant model for running these pipelines than what we've been doing for the past decade of running jobs on ephemeral virtual machines." Dan thinks that's inevitable, whichever platform or open source tool gets there. RWX is also built around container images rather than proprietary VM base images.

## Hosted First, Open Source Later

Dan expects RWX to open source more over time, but started hosted on purpose. A commercial product funds the long run, and Dan finds it better to go from there to open source than the other way around, where you end up with a rug pull. Matty compares it to the Apple approach: solve it for one kind of hardware first, instead of someone running a particular version of Arch with Bitbucket. Dan says it's easier to go from one to N than from zero to one.

For listeners, Dan offers an email address, dan@rwx.com, and extra free credits on top of the roughly $100 that comes by default, which is usually enough to see if it works. Matty, the infrastructure person on an internal marketing tool, closes by saying there are things to go look into.

## Links to Resources Mentioned

- [RWX](https://www.rwx.com/)
- [Bazel](https://bazel.build/)
- [CruiseControl](https://cruisecontrol.sourceforge.net/)
- [Thoughtworks](https://www.thoughtworks.com/)
- ["The Deployment Production Line"](https://dannorth.net/docs/deployment-production-line.pdf), by Jez Humble, Chris Read, and Dan North
