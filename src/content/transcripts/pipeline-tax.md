[00:00:00] 

**Matty:** It's time for Arrested DevOps, the podcast that helps you achieve understanding, develop good practices, and operate your team and organization for maximum DevOps awesomeness. I'm Matty Stratton. We are going to dig into the wild, wild world of pipelines and maybe looking back at them, ~~uh, uh,~~ with, with a critical eye.

~~Um, ~~and joining me to talk about that today is, uh, Dan. Dan, welcome to the show. Uh, can you tell our, our listeners just a little bit about yourself, and we'll... then we'll get right into it?

**Dan Manges:** Yeah. Hi, Matty. Thanks for having me. My name's Dan Manges. I'm the co-founder and CEO of RWX. Uh, we are largely a CI/CD platform, uh, that's taken a more agent-native approach to continuous integration. Uh, it's a problem that we felt like was relevant before AI, and it's become even

relevant now 

**Matty:** Excellent. [00:01:00] Yeah, uh, so like I said, you know, we, we, we, we love pipelines around here. You know, this kind of goes all the way back to some of the early ideas in DevOps when we think about the continuous delivery book and everything. It's everything is a, is a pipeline. We wanna shove everything in pipelines.

Um, but it's not always that simple, right? And I think it'd be interesting to look back at from, from your experience and, and, and the things you're working on, what are some of the things that, that we get wrong, some of the things that maybe require that, that, that new, uh, critical eye. So, you know, I kinda was looking at your background, you know, your Thoughtworks, your Braintree, Root, you know, RWX.

Like, maybe tell us a little bit, uh, like what are some of the things that you observed and learned about pipelines and CI, and what, what keeps bringing everything back to this idea?

**Dan Manges:** I think there's been a theme through my career of focusing a lot on developer tools and engineering productivity. I had spent, as you just called out, [00:02:00] a couple years as a consultant for ThoughtWorks,

is the company that wrote the book on 

**Matty:** yeah. 

**Dan Manges:** integration. Uh, so ThoughtWorks, you know, very formative in agile methodologies, developer practices, developer tools.

Uh, they even had their own continuous integration platform for a while,

CruiseControl. Uh, so I was surrounded 

**Matty:** Oh, wow. Yeah, that's a, that's a, that's a deep cut.

I used it too.

**Dan Manges:** It's, yeah, it's a throwback. Um, and then, you know, I left consulting and spent a little bit over a decade as a C- CTO of a couple of rapidly growing startups. Uh, Braintree in the payment space, which acquired Venmo and was then acquired by PayPal, and then I started a car insurance company, Root, uh, which launched in 2016 and went public in an IPO in 2020, four years later. So through both those experiences, I focused a lot on trying to maintain a really high engineering velocity, even as our teams were rapidly scaling. And of course, there's some diminishing returns as you grow larger and you have more people and more code and more users who could be [00:03:00] impacted by your changes. Um, but I also felt like some of what we were doing didn't scale as well as I'd hoped, especially with the technology and the code base. And I'd looked into this landscape. I realized that big companies like Google, they had their internal build system, Blaze, that inspired the open source Bazel, and there were all these amazing ideas out there, but nothing that put those ideas into a platform that was readily adoptable by the everyday engineering organization.

**Matty:** can we think about... And yeah, yeah, and, you know, again, that, that pedi- that pedigree sort of that background, you know, every- and a lot of people don't really realize how much, you know, and we're, we're very familiar with Jez and Dave's book, but, like, that came out of a paper, and I always, I always have to give a shout-out to my friend Chris Read, who's, like, the, the uncredited per- Like, that the original CD paper was written by Jez and Dave and Chris, and then he didn't, he didn't write the book, but...

And, and it's amazing if you... I, you're smiling. I think you know Chris. He's also the, one of the most humble people you'll meet in your life. He will drop that buried lead, and you'll be like, "Oh, you're, like, super smart." Anyway, [00:04:00] but some of... You're, you've, you've, you've, like you said, you've observed that. Can you maybe share a story or think about a team where, you know, sort of where the pipeline shaped how they work?

You know, 'cause sometimes the pipeline comes from how you work and sometimes how you work. You know, tools shape culture, culture shapes tools. Where's a case where sort of that pipeline influence the work maybe not necessarily for, for good or maybe for good?

**Dan Manges:** I think the very best engineering organizations have really adopted continuous delivery, and it's partly a forcing function for making sure that, uh, there's a sufficient test suite and regression test suite in place that they can have confidence that if the build is green, that they can ship that code to production. Um, obviously, you know, there's a lot of ways to manage and mitigate risk with software engineering, and even once you ship a release, you can do feature flags or gradual rollouts or canaries. Um, but regression testing, uh, from my vantage point [00:05:00] is, you know, the, the primary mechanism that the best engineering teams have to have confidence in their release process. And we've seen a lot of engineering organizations go from being scared to release to being confident in shipping, and I think that's the main thing that a healthy CI pipeline can provide. Uh, ClickFunnels, uh, they were, they were one of our earliest customers, and they had focused a lot on this. They, uh, had new engineering leadership that recognized the importance of this and, you know, they initially had like a multi-day manual release process with a lot of manual, you know, QA and gates and promoting between environments and, you know, over time, they worked from, you know, taking days to ship to shipping several times per day, which meant, you know, the feature velocity and the rate at which they could improve their products and, you know, get changes into their customers' hands was just meaningfully accelerated

**Matty:** that's, that's [00:06:00] all the, the, the good. So what... To maybe put, not, not necessarily the cynical hat on, but you know, when I think about when, when maybe there's something, when, when, ~~um, ~~when the tool itself and the pipeline itself might change how we think about things. So I think about especially when we have like flaky tests or, you know, and this can already, not to, not to sort of, you know, guide the que- guide the question, but like when I think about normalization of deviance, right?

You know, when we sit there and we're like, "Okay, well, we have all these tests, we have these things, but these ones are flaky. So yeah, sometimes it'll be red, but we move on." Like, how, how is that... But how does, how does having that change how we th- how a team might think about releasing their software?

**Dan Manges:** This is an issue that a lot of engineering teams run into. And it's actually

we focused on very early in 

**Matty:** Ah, yeah

**Dan Manges:** RWX was flaky test detection mitigation, uh, more efficient test suite parallelization, test suite-based analytics. Because, uh, for the most part, uh, CI [00:07:00] pipelines, you know, really are focused on running automated test suites.

Obviously, you can do a lot of other things in them, but automated test suites, I think, are the core of what engineering teams deal with. And, uh, you're certainly right. You know, flaky tests can become problematic. Um, you know, any sort of reliability, the overall performance, uh, you know, can have implications.

And, um, there's a lot of practices I think teams use to manage this. Uh, it's something that, that we focused on providing was just insight into which tests are flaking the most often. Uh, we ship the ability to, like, quarantine flaky tests. So, you know, a lot of engineering teams will decide, oh, this test is flaky.

It's getting in the way of getting releases out. Well, rather than have to mark the test pending or delete it and then open a PR for that, and then have everybody rebase their PRs on top of that PR, you know, the ability to dynamically co-quarantine, uh, can, you know, really speed your engineering team up. Additionally, uh, another thing that we focused on at RWX

the ability to retry only failed tests, and 

**Matty:** Mm. 

**Dan Manges:** not

retry the job had failed 

**Matty:** Yeah, [00:08:00] yeah, yeah.

**Dan Manges:** It is, you 

**Matty:** It's just that one.

**Dan Manges:** just retry that one that failed. 

**Matty:** Yeah, 'cause a job could have 2,000 tests in it, and you're just like, yeah, you're like, and go to GitHub Actions, you're like re- like you said, retry failed job. You're like, "Sweet, okay, well I'll be back in half an hour," 'cause one test of 1,000 failed, yeah.

**Dan Manges:** and sometimes a different one flakes, you know, 

**Matty:** Yeah, yeah. 

**Dan Manges:** also retrying everything that had passed the first time. Um, you know, so this, this technique can also, you know, really help with some of these trade-offs that you're talking about. Of course, you have to be careful and you have to be pretty disciplined with it 'cause you do wanna make sure that your test suite doesn't somehow have some property where the test always fails on the first

execution and then always succeeds on retry when run 

**Matty:** Yeah 

**Dan Manges:** Um, but that usually comes down to, like, state management inside your test

environment, um, you know, which, uh, is 

**Matty:** Yeah, sometimes if it's not warm or it's like, yeah, a cold start is, is d- What... So I'm, I'm curious about the, the quarantining thing. So when you quarantine a test, is [00:09:00] it temper- 'Cause how do you, how do, how is that different than just the, again, normalization of devious was, "Oh, it's flaky, so we'll skip it."

Like, if, if something's quarantined, is that got like some type of time bound to it or it, or it will only be for this run or, you know

**Dan Manges:** I think it certainly could. Um, we d- we don't provide that right now, but, um, you certainly could do that. You could have them, you know, time out after a certain period of time, you know, force them to be resolved or refreshed. Um, and they are still running, so you could even detect, oh, hey, this test has gone from being flaky to failing

the time. You know, you might need to look into this. 

**Matty:** Oh, so when it's quarantined, it's just not a blocker anymore. It doesn't, it doesn't not run, it just does... It, it's allowed to fail, basically. 

**Dan Manges:** Correct. Yep. 

**Matty:** Oh, okay. Interesting

**Dan Manges:** a quarantine test fails, the build will still be green.

you know, it's, it's a tool, and like 

**Matty:** Yeah

**Dan Manges:** you know, good judgment around when 

**Matty:** Yeah 

**Dan Manges:** to use it. Um, but it is a nice tool at an

engineering [00:10:00] team's disposal 

**Matty:** Yeah, I think it's a really, uh,

uh, idea because like you said, you know, a lot of times it would either be like, "Okay, I'm just gonna keep fighting this till I can get it right," or, "Now I'm gonna go on this yak shave and go fix this weird test, and I can't ship the other thing." Um, just like, yeah, again, the, the nervous part of me goes, "Okay, well then it just becomes one more thing that we just skipped," you know?

Um, it's, it's interesting too because... And we'll, we'll, we'll talk, I wanna, I wanna talk a little bit more about how, you know, agentic work changes things or where it comes in, but I, I, I continually be amu- become amused by how my coding agent comes up with all the same excuses that human developers do for things, which I guess they were trained on it, which is, "Okay, well the test failed, but I didn't touch that stuff, so it couldn't be my..."

I'm like, "Everything ran fine this morning," and you know what I mean? Like, you know, and, and, and it's the same conversat- you know. ~~Um, ~~'cause, 'cause I think that's... And that's where it gets risk, 'cause we go back and forth [00:11:00] where we wanna have lots and lots of tests, and that's great, but then, then they get in our way, and then our answer is just like, "Well, just skip them," or, "It's, it's okay."

Um, when... So when you, you know, kind of thinking about how your approach to, to, to, to this has evolved, you know, your first, you know, kind of these times where we're building on existing pipelines, you know. So where do those ceilings get hit? Like, where do you, you know, besides the things we already talked about which is like, okay, flaky test, but where are some of the other places that these, these pipelines hit their ceiling?

**Dan Manges:** Really, as we looked into this space, um, continuous integration hasn't changed much in the past, in the, yeah, in the past decade, almost since the advent of, uh, the practice. And I felt like there was a big opportunity to really kind of overhaul the abstraction and execution model for CI. You know, back to the example that you just cited around, "Hey, this thing broke, and [00:12:00] I didn't touch it." Um, one thing I always hated as an engineer was having to wait on CI to run, especially for tasks that, like, weren't related to my changes at all. And I'm sure a lot of engineers can appreciate the experience of having made a change to one small portion of a code base, and this pipeline is kicking off, spinning up a fleet of virtual machines that is running all of this automation that, you know, really is in no way related to the change that you just made. Uh, so not only is it slowing down your feedback loop, but it's running a lot of unnecessary compute. And I had done a lot of work in past roles around, like, build optimization, like diff-based analysis and, you know, looking at Git commits to, like, dynamically determine, like, what needs to run. Um, I had pioneered a blog post centered around the concept of modular monoliths to really encourage having modularity within a monolith and microservices not being the only, you know, solution to that problem. Um, but really, as I looked into the CI space, it felt like there wasn't anything that [00:13:00] could h- like, be conducive to that and help teams execute with that model. Uh, and that's, that's what we've focused on, um, is... RWX is a CI platform built around graph-based execution 

**Matty:** Mm-hmm. 

**Dan Manges:** and content-based caching, so it eliminates all redundancy from CI pipelines.

And that redundancy comes in two forms. One is intra-run. Like, with the existing CI model or the legacy model, you paralyze your pipeline into independent jobs. Every job runs in its own VM, but every one of

is running a lot of the same setup

**Matty:** Mm. 

**Dan Manges:** know, we-- I, I, I 

**Matty:** Yeah. 

**Dan Manges:** as a, you know, practice, DevOps practitioners have adopted ephemeral infrastructure because there's so many good properties of that.

But there's also the trade-offs of, like, these ephemeral VMs are all having to run identical setup steps every single time, and graph-based execution eliminates that. Your setup runs not once per VM, but literally just once, regardless of how much you're going to fan out. And then content-based caching eliminates all [00:14:00] inter-run redundancy, where between runs, you're running the exact same commands on the exact same files over and over again. Because with content-based caching, the platform looks at the command that you're running, it looks at the contents of the source files, and can determine if that's been

before, and if so, it can skip it and produce a 

**Matty:** Mm-hmm, right. 'Cause it says it already was tested, yeah

**Dan Manges:** Yep. 

**Matty:** Interesting. Interesting. Yeah, it's, it's always sort of a weird ... And I, I would imagine with having the, the tooling help a little bit, 'cause I, I, I still kind of go back to my, my, you know, ~~um, ~~I'm gonna keep saying that I'm cynical, uh, is the, well, how do you know that your change, that this, your change wouldn't change the

And, and I remember years ago back when I was at apartments.com and we were doing, we would run, like, A/B tests, and then during an A/B test we're saying, "Okay, well, there's a, it's a, a freeze. We're not, we're not pushing changes because we need to evalu-," you know, like, you don't want to move the thing while you're testing, you know, your, your A/B.

And then people would probably be like, "Oh no, but this change won't change people's [00:15:00] behavior." And I'm like, "Well, if you are, if you know everything about people's behavior, why do we have to run an A/B test?" You know? Like, "No, no, it won't impact it." And we're like, "Okay, but how do you know?" ~~Um, ~~I think that's probably a little bit easier or, or more reasonable when it comes to something saying this code path is never tested.

But again, the cynic in me goes like, okay, but a certain point you still end up having to have some integration piece of that. And, or, or some of this presumes really good code hygiene. Like, you could say, "Hey, if I have really strong contracts between my ser- or, and the modules and everything," cool, you're right, I don't have to test that.

But, 

**Dan Manges:** Yeah. 

**Matty:** but are you sure? 

**Dan Manges:** Right. Oh, 

**Matty:** know? 

**Dan Manges:** No, I mean, you're definitely right. And I focused a lot

on avoiding both false negatives and 

**Matty:** Yeah 

**Dan Manges:** It's like, you know, I neither want to run something when I don't need to, but I also especially don't wanna not run something when I did need to. 

**Matty:** Ja. 

**Dan Manges:** I think that's a problem a lot of pipelines have had.

You know, engineers, 'cause I'll, I'll talk about this and people are like, "Oh yeah, we do that, like, in our pipelines and everything," and you look at the [00:16:00] implementation and, you know, I've seen cache

keys with, like, a V17 suffix in them 

**Matty:** Yeah. 

**Dan Manges:** the cache has gotten messed up, and

somebody's solution to that problem is, like, bump the cache 

**Matty:** But yeah. 

**Dan Manges:** you know, their, their cache key is just suffixed on V17 now.

And, um, the, the nice property of content-based caching is if you do it right, you don't get false positives. Um, because in a lot of platforms, when you come up with your cache key manually, you, like, decide which files are relevant, you hash those files and, you know, produces some hexadecimal string that you use in your cache key. The problem is when you do that on an ad hoc basis, all those other files that you don't include are actually still there on disk, meaning they could affect the

and you're ignoring them. 

**Matty:** Right 

**Dan Manges:** changes one of those files, they don't change one of the hashed files, so they do get a cache hit when they shouldn't have, and then later the build just breaks on somebody else. Uh, but with the way we run CI at RWX, uh, our, our platform will only expose the files included in the [00:17:00] cache on disk. So when you specify and you're like, "Hey, I want to run this task, and only these files are relevant," all of the other files are removed from disk entirely, so you never get a false positive on your

cache hits 

**Matty:** Interesting. Interesting. So Obviously the answer is use, use, you know, RWX. Do, do all the, the graph, the stuff, that's all great. But if we, if we think about, and I wanna ask a little bit more about that, but when we think about, you know, things like there's a slow pipeline, pipeline chain like that, if that encourages people and teams to batch changes, do you think is that purely a tooling problem?

Or does that end up being something that, like, even if you fix the tooling, do tho- are, are, are they hard habits to break?

**Dan Manges:** I think this is really interesting right now, especially with AI, um, because I do think a lot of engineering teams really didn't focus on fast CI pipelines because m- in most organizations, your PR

had to wait on peer review anyway, [00:18:00] and, and that was going to be slower than your CI pipeline. Well, I, I would certainly hope so. Um, and somebody's like, "Well, I'm gonna open up this PR." Yeah. I mean, does it matter if CI takes five minutes or 15 minutes or 30 minutes to run? Because I'm gonna have to wait, you know, three days to get one of my peers to review this PR 

**Matty:** Yeah

**Dan Manges:** And maybe you failed a little bit on the other side of that.

Once you do have approval, something failed, and you wanna fix it and just accelerating that feedback loop. But we were kind of operating, you know, with these slower feedback loops in general. But you kind of look at things now, and you do look at teams that maybe have a different dev process that are trying to merge faster and, you know, on the surface, the difference between a 15-minute and a five-minute CI pipeline may not sound that huge.

Like, uh, is 10 minutes that big of a deal? But you're talking about four cycles per hour versus 12 cycles per hour. You know, meaning that in, in some cases, you are going to get code out far

with a five-minute pipeline instead

a 15-minute

**Matty:** [00:19:00] Yeah. And, and I think it's like, I think there's other habits too that sometimes get, get missed when you, when you know you have that pipeline tax. And I, I'm thinking about one specifically for me, which is I, again, because we are shipping, we're trying to ship faster because of AG. It makes it easier for us to also, for me to sit there and I'm like, "I got like four different PRs I'm working on in parallel.

You know, this is doing this." And then what will happen, they start to collide, and then if my, if my pipeline, and I'm gonna speak from experience, one specific thing I'm working on now, it's a good 15 to 18-minute run. I'm like, "Oh, well you know what? I merged this PR, so now I gotta rebase, 

**Dan Manges:** Yeah. 

**Matty:** the whole damn thing again," right?

And, and then, and then what, what do you do? You go, "Nah, it probably didn't touch files. I'm probably okay to not rebase it then," right? 'Cause I don't wanna sit and wait times however many, and then the bad habits come in because... And then you sit there and

either ourselves or, again, the agent will sometimes be like, "Well, it didn't touch any of [00:20:00] the same files."

So like, which is, by the way, like, 'cause again, the cynical sysadmin in me teaches my agents to be incredibly cynical and pessimistic and say like, "Never assume anything, and assume everything is gonna be terrible." Um, which ends up making everything take, take longer. ~~Um, ~~so now, so the, the graph-based CI like we're talking about, like we talked about a lot of the ways that it improves that.

Where, where does it like maybe not work as well? Or maybe what are some of the instances where it might not be the right answer?

**Dan Manges:** I've been really, uh, thrilled by how effective it is across a wide variety of code bases and different, you know, languages, runtimes. Like, one thing I really wanted to focus on when building RWX was building a language-agnostic platform. You know, I didn't wanna build tooling that was hyper-optimized for one specific framework.

Uh, I feel like many of the engineering teams we, we work with are polyglot organizations that, you know, maybe, yes, have one repo that, uh, is what they [00:21:00] predominantly work on, that is built around one language or framework. But inevitably, you know, there's, there's gonna be a mix of languages and runtimes, um, you know, in- inside an engineering organization. And Uh, the interesting thing about graph-based execution is there's really just, like, one property you need, and this is kind of true for the content-based caching as well, um, which is effectively what it's doing is, uh, adjusting the granularity for, like, atomic executions. So in a traditional CI pipeline, the job is the atomic level of execution.

Like, an entire job runs, an entire job passes or fails. Uh, you don't really know what's happening within that. Yes, maybe your pipelines are defined as steps, but it's all stateful execution. You know, that step could be doing something that affects the next step.

Like, it's, it-- the job is the unit of execution. But that also means, you know, when something fails 12 steps into a job and you have to retry it, you have to

re-execute steps one through eleven again, 

**Matty:** Mm-hmm

**Dan Manges:** the job is the atomic [00:22:00] unit of execution. With a graph-based pipeline, it's really like you could imagine taking every individual step in your CI pipeline and executing each step atomically, um, and then saving the state change from each of those steps, um, so that you don't have to re-execute them. Um, so really the only implication there, and it's actually I've found, like, fairly small, is that every step does have to execute independently and atomically, meaning it can't be stateful, meaning you can't do something like spin up a background process that then your next five steps are going to use. Um, if you want to do that, all that has to get rolled into one execution. Anything that's stateful has to get rolled into, like, one execution, meaning, you know, if you're gonna spin up like a background service, you have to spin up that background process in line with the task that you're defining. But otherwise, your Git clone, your system packages, pulling down Docker containers, even setting up Docker volumes, you know, uh, preparing with your database, all your package manager installs [00:23:00] and, you know, the wide variety of things that you wanna configure for your CI pipeline, you can execute all those atomically, all of them individually.

You define them once, you execute them once, and then you can use them as, uh, dependencies where you fan out and can run, you know, as many parallelized things as you want on top of that. So it eliminates a lot of redundancy in the execution, but also the definition. I just find it like a more ergonomic way to define a pipeline by, um...

I, I guess you just don't have to think about parallelization at all. Like, in the old model, every time you go to add something new, you have to be like, "Well, do I make another job for this, and then I have to copy and paste all that setup into its own job, or do I just, like, tack this thing onto the end of an existing job?" With a graph-based

model, you just don't think about parallelization. You just 

**Matty:** Okay. Yeah 

**Dan Manges:** run, you define the dependencies between it, and everything runs with maximum parallelization based on that dependency graph. So, you know, oftentimes it is a linear setup and then fanning out, but even your setup steps will [00:24:00] automatically run in parallel if there's no

dependencies between them. 

**Matty:** Interesting. And is there a way, 'cause this is in some ways kind of a fundamental rethink of the, you know, right? You're, you're, you're, you're kind of blowing it all up when, when you do this. Like, if we've got a pretty elaborate, complex pipeline, like, can, can you kinda eat this elephant in bites, or is it just sorta like you bring it up next to it?

Like, how do you, how do you, uh, take this on if someone wants to rethink the way they're doing this? 

**Dan Manges:** Yeah.

I think

has been a game changer for

**Matty:** Yeah.

**Dan Manges:** uh, the, uh, 

**Matty:** Tell the robot to do it, yeah.

**Dan Manges:** yeah, Um, but really for improving dev tooling overall. Like Matty, I

thinking about earlier when we were talking about the flaky tests, 

**Matty:** Yeah

**Dan Manges:** of those where it's like, oh, you really wanna fix that test because you want whatever the test is trying to prevent or check or whatever, like you really want that as part of your test suite.

But

like, is it worth the day of engineering time it's gonna 

**Matty:** Yeah 

**Dan Manges:** to figure out why this thing is flaking? And I think this like high value but

[00:25:00] effort, but small in scope, 

**Matty:** Yeah 

**Dan Manges:** of engineering work, you know, is just such a good candidate for AI agents. Because yeah, it might not be worth a day of engineering effort to update this one test, you know, to

longer be flaky, but If an agent

**Matty:** If an agent's doing it while I'm doing something else, yeah, 

**Dan Manges:** investigate it, you know, all of a sudden you can do it.

Same thing with a CI pipeline. You know, it used to be a really daunting thing for an engineering team to migrate a CI pipeline, and we used to do it for a lot of engineering teams running on RWX. Um, but now agents can, uh, pretty much just one-shot it, especially because

we also took like a CLI first approach to

CI

**Matty:** Mm-hmm 

**Dan Manges:** instead of a Git first approach, 

**Matty:** Yeah 

**Dan Manges:** which also just really accelerated those feedback loops.

'Cause agents, if agent-- if you can

get an agent running in a loop with validating its 

**Matty:** Yeah, yeah. 

**Dan Manges:** yeah, probably a meta point of what we're talking about here in general, ~~um, ~~you know, agents are just so productive at that. Just, you know, keep running this until it's successful and keep making changes until you figure it out.

**Matty:** [00:26:00] Yeah, so along those lines, you know, not to be pitchy, but, you know, pitch a little bit here. You know, so if people wanted to try with RWX, because again, you, you're, it's a, you know, I've lo- looked into it a little bit. You know, it's, it's a whole CI platform that has pricing and co- of course it does, 'cause there's compute and stuff.

But sometimes I'm like, if, if I just wanna see, like, does this actually solve my problem? Is that something with the OSS, with the CLI that I can at least maybe, again, same thing, turn my agent loose on it and say, like, "Let's evaluate this in, in a way without having to eat the whole elephant and actually start, you know, committing."

No pun intended.

**Dan Manges:** Yeah. Yeah. no, uh, I appreciate you

asking about that. Um, yeah, uh, 

**Matty:** I, I may be asking for my own, like, you know, per- personal reasons of wanting to check it out, you know, but yeah

**Dan Manges:** No, I RWX is a hosted CI platform, but, um, I do feel like these concepts I'm talking about, um, are--

There's this other way, we won't get into it now, but there's this 

**Matty:** Sure, yeah 

**Dan Manges:** what we

which is being a distributed container runtime. 

**Matty:** [00:27:00] Mm-hmm 

**Dan Manges:** is also built around container images instead of like proprietary custom VM base images, like even GitHub Actions runs where they're bundling 

**Matty:** Ja. 

**Dan Manges:** of software into it. Um, but these techniques I'm talking about I think are the future of CI, regardless of whether it's in RWX or other platforms. Graph-based execution, CLI-first interfaces, and content-based caching are just a more ergonomic, performant model for running these pipelines than what we've been doing for the past decade of running jobs on ephemeral virtual machines. So I feel like this is inevitable, regardless of whether it happens within RWX or other platforms or open source tools. And in fact, I think over time, we'll even open source more of what we've

We just wanted to start with a hosted system because, um, you know, we're building this for a long run. It's the best way to be able to continue investing and building this platform is building a commercial product, and I find it better to go from that way to open source than the other way around, you know, where companies end up, um, you know, with a rug pull that

I, I think it doesn't do right by the [00:28:00] community.

Um, 

**Matty:** Well, right, 'cause you have to,

uh, or, like you said, the, the rug pull, or even when you're sanding off those rough edges and stuff, at least to have a little bit of the, you know, sort of maybe a little bit of the Apple approach, right? Which is like, okay, there's only one kind of hardware, so we only need to solve it for this.

And then you could, you know, it doesn't mean you have to stop with that, but, you know, that it's certainly a lot easier than if you start right away and someone's like, "Well, I'm trying to run this on this version of Arch that's doing this thing using Bitbucket and whatever." And you're like, "Great, now I have to figure all that out."

So, you know.

**Dan Manges:** No, definitely. And the, you know, and

you make that one to two kind of a leap, you know, usually you can go 

**Matty:** Yeah. Yeah 

**Dan Manges:** one to N a bit easier, and I think we'll do that over time. But yeah, and certainly, you know, for, uh, listeners of Arrested DevOps, I mean, this, these are the communities that we love being a part of and, you know, we spend all day working with DevOps teams on pipeline.

So, um, if anybody ever reaches out to me, I'm dan@rwx.com. I'm happy to give people extra free credits. There's like $100 by default, which is usually enough to explore [00:29:00] and see if it works. But, uh, certainly for listeners of Arrested DevOps, happy to give people, you know, additional

free credits, uh, to test it out 

**Matty:** Well, that's great. Uh, this has been, this has been super, super awesome. I have, uh, things that I need to look into now 'cause I, you know, uh, even though I'm, I'm not officially working in engineering, when you're someone that's been an infrastructure person for forever, and now especially, we've, we've had, uh, other episodes on the show, we talk about this, about how I become the sort of infrastructure person on our internal marketing tool.

So I have my own stuff and I'm just like, "Ooh, this is all relevant to, to my interests." ~~Um, ~~so I have to check it out. But yeah, if you, uh, go to arresteddevops.com/pipelinetax, that'll have this episode show notes. We'll put in any, any links to things to check out, uh, and take a look at. Uh, if you go to arresteddevops.com/itunes, you can leave us a review in the Apple Podcast store.

Uh, it supposedly helps other people find the podcast, but find all the places to listen at arresteddevops.com/subscribe. Dan, thank you for joining me today. This has been super interesting, and I feel like there's a lot more to dig [00:30:00] into, which is what I say on every show, but I'm sure we'll, we'll have you back in again to dig into this a little bit more.

**Dan Manges:** Yeah.

thanks Matty. I love talking through this 

**Matty:** Yeah,

This is Arrested DevOps, and remember, there is always DevOps

**Dan Manges:** And the banana stand

