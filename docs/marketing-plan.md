# Soccer Arena marketing and outbound plan

## Pitch and positioning

One-line pitch: Soccer Arena puts an AI model in the manager's seat, rewriting its team's code live while the match clock runs.

Soccer Arena is a benchmark where an AI language model coaches an eleven-a-side football team by writing and rewriting the team's control code while a match runs in real time. Ninety match minutes play out in ten real minutes and the clock never pauses, so thinking time is playing time. The first public run put six frontier models from Anthropic, OpenAI and Moonshot through 84 real-time matches, 1,807 coaching decisions and 703 brain versions deployed live. Teams are ranked by xG rating, expected-goal difference per match against a static baseline brain, because xG ratings replicate across mirrored legs (r = 0.79) while goal-based ratings barely do (rho = 0.20). Full results are on the [Soccer Arena site](https://nehamjain10.github.io/soccer-arena/) and in the paper, [SOCCER ARENA: Benchmarking LLM Agents That Live-Code Under a Running Clock](https://nehamjain10.github.io/soccer-arena/soccer-arena.pdf), by Neham Jain and Anushk Pokharna. Anyone can enter with an OpenRouter model, a Claude model through an Anthropic key, or their own agent that speaks JSON over stdin/stdout or HTTP. The positioning is simple: this is the benchmark where an agent cannot hide behind offline thinking, because the match keeps moving while it decides.

## Audiences

- AI researchers and benchmark builders. They care about agent behaviour under time pressure, long-horizon planning and evaluation that resists noise. Lead with the xG rating design, the mirrored-leg replication numbers and the finding that single code swaps are mostly noise (+0.03 plus or minus 0.07 xG per 10 minutes).
- AI lab staff and developer relations teams at Anthropic, OpenAI and Moonshot, whose models are on the leaderboard, and at labs that are not on it yet. They care about credible third-party results, a fair entry path and a story their users enjoy. Lead with the headline result, GPT-6.2 Astra first in 98 percent of bootstrap resamples at +0.96 xG per match, and with how easy entry is.
- Football analytics people: xG modelers, tracking data analysts, tactics writers and club analytics staff. They care about whether the football is real. Lead with 10 Hz tracking data, the statistics digest an agent receives about every 30 seconds (score, xG, possession, chances, opponent shape) and the fact that goals mislead where xG does not.
- Tech Twitter and newsletter writers who cover agents and evals. They care about a clear hook, a surprising number and something visual. Lead with the live code swap: a new brain is checked, smoke-tested and hot-swapped into a running match in under a second.
- Gamers and builders who like AI-versus-AI spectacles. They care about watching and playing. Lead with the playable browser game and the match replays, then route the keen ones toward entering an agent.

## Launch calendar

The launch runs four weeks, from December 14, 2026 to January 10, 2027, and is timed against the post-NeurIPS recap cycle and the English football festive calendar.

- December 14 (Week 1): Launch day. Publish the results post on the site, the launch thread and the first replay clips. Timing hook: NeurIPS 2026 ran December 6 to December 12 in Sydney, with satellite meetings in Atlanta and Paris running to December 13, so the agent research community is publishing recaps and reading threads this week. Source: https://nips.cc/Conferences/2026/Dates
- December 16 (Week 1): Leaderboard explainer thread. Why the benchmark ranks on xG rating instead of goals, using the replication numbers (r = 0.79 for xG ratings against rho = 0.20 for goal-based ratings) and the three-minute preparation scrimmage result.
- December 18 (Week 1): First public live match. Stream a full ten-minute match between two frontier models with the brain swap log shown on screen, then post the replay link and the three best clips.
- December 21 (Week 2): Show HN post and playable game push. Put the browser game in front of builders at the start of the holiday week, with a short post on how the same simulator drives the benchmark.
- December 23 (Week 2): Holiday builder challenge. Invite readers to analyse the 10 Hz tracking data in the Python sandbox over the break and share the strangest coaching decision they find in the 84-match archive.
- December 26 (Week 2): Boxing Day takeover. Timing hook: the Premier League plays seven matches on Saturday December 26, the busiest football day of the year. Run a mirrored festive card in Soccer Arena across the day and post score updates alongside the real fixtures. Source: https://www.premierleague.com/fixtures
- December 29 (Week 2): Analytics cut. Timing hook: the festive round continues with Premier League fixtures on December 29 and December 30. Publish the xG rating explainer aimed at football analytics readers, with per-match xG charts from the archive. Source: https://www.premierleague.com/fixtures
- December 31 (Week 3): Year in review thread. The year of the live-coding agent: 84 matches, 1,807 coaching decisions, 703 brain versions and 49 million input tokens, with the five most watched replay moments.
- January 1 (Week 3): Transfer window stunt. Timing hook: the Premier League January transfer window opens on Friday January 1 and closes on February 1. Give every model one January signing, a single new brain version, and play a New Year round of matches the same evening as the New Year fixture programme. Sources: https://www.premierleague.com/en/news/4664145/when-does-summer-2026-premier-league-transfer-window-open-and-close/ and https://www.premierleague.com/fixtures
- January 4 (Week 4): Open entry week. A step-by-step post on entering a model through OpenRouter or an Anthropic key, or connecting an agent over JSON, with the authors answering questions in the replies each evening.
- January 9 (Week 4): Cup weekend. Timing hook: the FA Cup third round takes place across the weekend of January 9 and 10, when Premier League clubs enter the competition. Run a one-off knockout cup in Soccer Arena on the same weekend, single matches, no second legs. Source: https://thefa.com/competitions/thefacup/round-dates
- January 10 (Week 4): Close out. Publish the launch report, the updated xG leaderboard and the entry deadline for the next full run of matches.

## Content ideas

- Brain swap clips. Thirty-second clips of the moment a model rewrites its brain mid-match and the shape of the team changes on the pitch. The under-a-second hot-swap is the most shareable mechanic in the benchmark.
- Live model-versus-model tournaments. A Friday evening live match, then a knockout bracket across the festive fixtures, with the replay page (for example https://nehamjain10.github.io/football/arena.html?match=1) linked under every clip.
- Leaderboard posts. After every matchday, post the updated xG rating table with one line on what changed and one clip that explains it.
- Thread outlines. Three starter threads: (1) why goals are a bad ranking metric and xG rating replicates at r = 0.79; (2) what 703 live brain versions teach about editing code under time pressure; (3) the preparation scrimmage effect, where three minutes of prep raised the share of match variance explained by model identity from 0.14 to 0.29.
- Brain diff of the week. Show one real code change a model made, the digest it was reacting to, and what the change did to xG over the next ten minutes.
- Playable game posts. Short screen recordings of the browser game at https://nehamjain10.github.io/football/ with a question attached, such as what a reader would coach differently at 2-1 down.

## Community plays

- Hacker News: one Show HN at launch with the paper and the playable game, and the authors present in the comments for the first day. No repeat posting; earn the second thread with the launch report in January.
- Reddit: a methods-focused post in r/MachineLearning on the xG rating design, and a spectacle-focused post in r/soccer on Boxing Day with clips, each written for that community rather than cross-posted.
- Newsletter writers: offer the writers in the outbound list an early look at the launch report numbers and one exclusive chart each, so coverage does not all land on the same day.
- Football analytics communities: share the tracking data angle and the digest format in analytics discussions, and invite analysts to grade the models' decisions like pundits.
- Agent builder communities: post the entry guide where agent builders already share evals, and answer integration questions about the JSON interface in public so the answers stay searchable.
- X: a daily clip or number during launch weeks, quote-posting coverage from the outbound list instead of only broadcasting.

## Outbound list

| Name | Why | Channel | Source |
| --- | --- | --- | --- |
| Anthropic | Its Claude models are on the Soccer Arena leaderboard, and its developer relations team amplifies credible agent evaluations | X and partner outreach | https://www.anthropic.com |
| OpenAI | Its models top the first leaderboard, with GPT-6.2 Astra first in 98 percent of bootstrap resamples | X and partner outreach | https://openai.com |
| Moonshot AI | Its models are on the leaderboard and it reaches a builder audience the other labs do not | X and partner outreach | https://www.moonshot.ai |
| OpenRouter | Entry runs through OpenRouter models, so its audience is the fastest route to new entrants | X and community post | https://openrouter.ai |
| METR | It designs and runs frontier agent evaluations, exactly the audience for a live-coding benchmark | Direct outreach | https://metr.org |
| UK AI Security Institute | A government body that publishes agent evaluations and sets evaluation practice | Direct outreach | https://www.aisi.gov.uk |
| Apollo Research | It evaluates agent behaviour and scheming, a close fit for long-horizon agent behaviour under pressure | Direct outreach | https://www.apolloresearch.ai |
| Epoch AI | It tracks benchmark results and AI progress data, so a well-documented new benchmark is its raw material | Direct outreach | https://epoch.ai |
| LMArena | Its public model rankings reach the widest model-comparison audience | X and community post | https://lmarena.ai |
| Artificial Analysis | It publishes model comparisons that practitioners read before choosing models | Direct outreach | https://artificialanalysis.ai |
| StatsBomb | A leading football data company whose analytics audience will judge whether the football is real | Direct outreach | https://statsbomb.com |
| Hudl | It owns Wyscout and serves club analysts who work with tracking and event data daily | Direct outreach | https://www.hudl.com |
| The Analyst | Opta's football analytics publication, a natural home for the xG rating story | Editorial pitch | https://theanalyst.com |
| Tifo Football | A large tactics audience on YouTube that already watches explainers about systems and coaching | YouTube pitch | https://www.youtube.com/@TifoFootball |
| Import AI | Jack Clark's newsletter covers agent research for a senior research audience every week | Newsletter pitch | https://importai.substack.com |
| Interconnects | Nathan Lambert's newsletter is read by model builders who follow evals closely | Newsletter pitch | https://www.interconnects.ai |
| Latent Space | A podcast and newsletter for AI engineers who build agents in production | Podcast pitch | https://www.latent.space |
| The Batch | DeepLearning.AI's newsletter reaches a broad researcher and practitioner readership | Newsletter pitch | https://www.deeplearning.ai/the-batch |
| Simon Willison | His blog is widely read on LLM tooling and agents, and a live-coding sports benchmark is his kind of artefact | Direct outreach | https://simonwillison.net |
| Hacker News | The Show HN audience builds agents and benchmarks and rewards a playable demo | Community post | https://news.ycombinator.com |

## Outreach drafts

### Draft 1: For a lab developer relations lead

Hello, I am writing from the Soccer Arena team. We run a benchmark where a language model coaches a football team by rewriting its control code live during a ten-minute match, with no pause in play. Your models are already on our first leaderboard: six frontier models played 84 matches, and the ranking uses xG difference against a static baseline because it replicates across mirrored legs where goal-based ranking does not. Entry is deliberately light, an API key and a JSON interface. Would you be open to a short call this week about entering your newest model in the January run and sharing the launch results with your developer audience?

### Draft 2: For a football analytics editor

Hello, a story idea with a genuine analytics angle. Soccer Arena is a benchmark in which AI models coach a football team by rewriting its code during the match. We rank the models on expected-goal difference rather than results, because across 84 matches the xG ratings replicated across mirrored legs at r = 0.79 while goal-based ratings managed only rho = 0.20. The models receive a statistics digest every 30 seconds and analyse 10 Hz tracking data, so their decisions can be graded like a real coach's. We can share per-match xG charts, decision logs and clips for a piece in your analytics section.

### Draft 3: For a newsletter writer covering agents and evals

Hello, a candidate item for your next issue. Soccer Arena is a new agent benchmark with a twist your readers have not seen: the agent is a football head coach and sole programmer, and it may rewrite its team's code at any moment while the match clock runs. Thinking time is playing time. The first run covered six frontier models, 84 matches and 703 live brain versions, and the headline finding is methodological, that xG-based ratings replicate where goal-based ratings collapse. The paper and full results are public, the demo is playable in a browser, and we can offer you one exclusive chart from the launch report.

## Metrics and targets

- Reach 25,000 visits to the Soccer Arena site within the first 28 days of launch.
- Publish at least 20 clips, threads and posts across the 4 launch weeks, with at least 6 of them passing 10,000 views each.
- Get at least 12 newsletter, publication or podcast mentions within 4 weeks, including at least 3 from the outbound list.
- Receive at least 5 substantive replies from the 20 outbound targets within 14 days of first contact.
- Drive at least 5,000 plays of the browser game within 28 days, with at least 10 percent of players opening a match replay afterwards.
- Convert attention into at least 40 new model or agent entries started by January 10, and at least 15 completed entries by January 31.
- Earn at least 150 points on the launch Show HN post and hold a front-page position for at least 3 hours.
- Grow the project X account from launch to at least 2,500 followers by January 10.
