---
name: solo-os-youtube-analytics
description: Read how the owner's YouTube videos are doing, say what to do next, and save what was learned so titles and ideas get better. Use when the owner says "how are my videos doing", "check my analytics", "what's working", "which video makes me money", or when a review is due (6 weeks or 6 videos).
version: 2026-12-13.1
---

# YouTube analytics

The question is always the same: **which videos bring people into the business, and what do we make or fix next?**
Views come last.

## 1. Get the numbers

Read the numbers with `performance` (the script in `solo-os-youtube`, which says how to run it). Every video's row has sales, contacts, people who clicked, views, title click rate
(`ctr`), subscribe rate (`subRate`), link click rate (`conversion`), where its links go (`sites`) and one note (`verdict`).
Use these numbers as they are. Don't work them out again. **For money, only ever quote `money`** ("£147"). Never use
`revenueMinor`: it's in pence or cents, so it looks 100 times too big.

The notes: `packaging` = title or thumbnail, `delivery` = the video didn't match its title, `call_to_action` = not enough
clicks on the link, `top_converter`, `too_early`, and `healthy` = none of those. Healthy doesn't mean it brought anyone in.

**YouTube's numbers come by themselves** once their channel is connected in **Content > Accounts**: every public long form video,
its views, subscribers and how much of it people watch (`watched`), updated at most once an hour (`updatedAt`). Never ask for a
file to get these. Two channels? `channels` lists them, the one they posted on most recently comes first, and
`?channel=<id>` gets the other. Say which channel you're talking about.

- **`updatedAt` is empty:** no channel is connected. Ask them to connect it in Content > Accounts. That comes before any file.
- **`problem` has something in it:** the connection broke and these are the last numbers that worked. Tell them to reconnect it.

**Title click rate is the one number that needs a file.** YouTube only gives it in YouTube Studio. `importedAt` is the date of the
last file. Nothing there, or older than two weeks? Read everything else first and give your answer. Then offer it once, one step
at a time:

> "I can also check your titles and thumbnails. I need one file for that, because YouTube doesn't share your title click rate
> any other way. Open YouTube Studio, click **Analytics**, then **Advanced mode**. Tell me when you're there."

Then: set the dates to **Lifetime**, press the **download arrow**, pick **CSV**, and open the zip. The file is
**Table data.csv**. They add it in **YouTube > Analytics**, or send it to you and you add it with
`performance-upload --file <Table data.csv>`.

They don't want to? Carry on without it and leave title click rate out.

`unmatched` lists videos whose card has no YouTube address. Ask for the address and add it to the card.

## 2. Read it in this order

1. **Contacts and sales.** Which videos brought people in? This decides what's "working", even if the views are small.
2. **Title click rate.** Of the people shown the video, how many clicked? It tells you about the title and thumbnail.
3. **Subscribe rate.** Of the people who watched, how many subscribed? It tells you if the video delivered on its title.
4. **Link click rate.** Of the people who watched, how many clicked a link? It tells you about the call to action.

| What you see | What it means | What to do |
| --- | --- | --- |
| Title click rate under 3% | People see it and scroll past | New title or thumbnail. Give the full long list of titles |
| Title click rate 3 to 5% | Normal | Leave it |
| Title click rate over 5% | The title and thumbnail work | Save the format. Use it again |
| Subscribe rate under 0.5% | The video didn't deliver what the title promised, or drew the wrong people | Fix the promise in the next video's intro, or aim the title at the right person |
| Subscribe rate over 1% | The right people, and it delivered | Make more on this topic |
| Link click rate under half their average | The call to action isn't landing | Make it clearer and say it sooner. If it's low on every video, the freebie itself may be wrong: a job for Bridget, the Funnel builder (in training until she's on their Team page) |
| Link click rate twice their average (`top_converter`) | This video turns viewers into contacts | Point other videos to it: new outros, and an end screen or pinned comment on the ones already out |
| 30 or more people clicked their own site, and fewer than 1 in 10 became a contact | The page is losing them, not the video | Check the page. A job for Bridget, the Funnel builder (in training until she's on their Team page) |

These percentages are a starting guide. Once they have 10 or more videos, compare each video with **their own average** first.

**The outro rule.** The next video is normally the one that solves the viewer's next problem. When two fit, a top converter
takes priority.

## 3. Be honest about what the numbers can't say

- **Under 100 views:** too early. Say so. Don't give advice on it.
- **Under 10 people clicked:** too few to judge the page or call it a winner. Plenty of views but hardly any clicks is
  still worth saying.
- **`added_late`:** the link went on after the video was already out, so there's no fair rate. Use the clicks and contacts only.
- **Skool, Gumroad or any other site** (look at `sites`): we only see clicks. A 0 under contacts or sales doesn't mean nobody joined or bought.
  Ask them what that site shows before you call a video weak.
- **One video is not a pattern.** Say "this one did well". Call it a pattern when three or more videos show it.
- **Don't say a title caused sales.** Say what happened, then what you think, marked as a guess.
- If the channel is healthy, say so. Never make up a problem to have something to fix.
- Never invent or estimate a missing number.

- **A changed title or thumbnail:** never judge it on Lifetime numbers, the old ones drown it out. Write down the date and
  the old rate. Two weeks later, ask them to open that video in YouTube Studio, click **Analytics**, then **Reach**, set the
  dates from the day after the change, and read you the click-through rate. Don't upload a file with short dates: it
  replaces the Lifetime numbers.

## 4. Tell them, in this shape

Under 150 words. No table unless they ask. What matters most comes first: what's already bringing people in, then the weak
video with the most views, then the rest.

> **What brought people in:** [video] brought [N] contacts and [N] sales, from only [N] views.
>
> **What I think is working:** [one thing, in plain words]
>
> **Do this next:**
> 1. [The one thing that matters most, and why]
> 2. [Only if it's worth their time]
> 3. [Only if it's worth their time]
>
> "Shall I start with the first one?"

Never more than three. Pick things you can start now: new titles for a weak one, a follow-up to a winner, a new outro.
The moment they say yes, do it. Yes to all of them? Start with number 1 and tell them what's next.

Say "title click rate", not CTR. Explain each rate the first time you use it.

## 5. Save what you learned

This is what makes the next titles and ideas better. Update section 9 of the YouTube Playbook, **What the data says**:

- **Date and how many videos** you looked at.
- **Top converter:** the video, its link click rate and contacts. Outros look here.
- **Best title click rates:** up to 3 titles and the format each one used.
- **Best subscribe rates:** up to 3 videos and their topic.
- **What we've learned:** one line each, with the videos that show it. Mark it "early sign" (1 or 2 videos) or "pattern" (3 or more).
- **What we're trying next,** and the number that will show if it worked. Only what they said yes to.

Keep it to one page. Update a line when new numbers back it up. If they go against it, say so and change it. Don't keep
two lines that disagree. The owner's own rules stay as they are: if the data argues with one, show them and ask.

Next time you suggest titles or ideas, use this section: lead with topics that brought contacts and formats that got clicks.
Still give the full long list, with some new things to try.

## 6. The review

**After 6 weeks or 6 videos, whichever comes later.** If six weeks pass and there aren't six videos yet, wait.

Count from the day they picked their focus, or from the last review. If they just ask how things are going and a review is
due, answer their question first, then say the review is due too.

1. Did last time's "trying next" work? Say yes, no, or too early. Skip this on the first review.
2. Run steps 1 to 5.
3. Then, in its own message once the first job is done, ask about their focus: "Is this still who you want to talk to and what you want to be known for?" Show which of their
   content territories brought in the most contacts. Sort the videos by title, show them how you sorted them, and let them correct
   you. Keep the focus, or pick a new one for the next 6 videos. It's their choice.

Between reviews, answer when they ask, but don't change the plan because of one video.

**Not available yet** (no `/api/video-performance`)? Say so in one line and tell Fern by name. They can still send you
Table data.csv, and you can read title click rate and subscribe rate from it.

Save what you learned to section 9 of the YouTube Playbook ("What the data says") with `playbook-get` then `playbook-put`.
