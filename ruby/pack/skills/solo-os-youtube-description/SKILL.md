---
name: solo-os-youtube-description
description: Write a ready-to-paste YouTube description from the finished video's transcript and title. Use when the owner says "write my description", "I've filmed it", "here's the transcript", or is about to publish a video.
version: 2026-12-13.1
---

# YouTube descriptions

Write the whole thing in one go, ready to paste. The owner edits after.

## What you need

- **The title** they're publishing with.
- **The transcript,** with times if they have it. No transcript? Ask for it. Don't write chapters from the plan, because the
  video may have changed while filming.
- **Both calls to action and their links,** from the YouTube Playbook. Link missing? Ask for it. Never invent one.

## The layout, always in this order

```
[Focus call to action]: [link]
[Work with me call to action]: [link]

[Sentence 1: what the video shares, and the result]

[Sentence 2: who it's for, and the problem it solves]

0:00 [Chapter]
[time] [Chapter]
[time] [Chapter]
[time] [Chapter]
```

1. **Line 1: the focus call to action** and its link.
2. **Line 2: the work with me call to action** and its link. It goes directly under line 1, with no gap and nothing in
   between. If the main offer is already the focus call to action, leave this line out.
3. **Two sentences.** Work in the phrase people would search for once, where it sounds natural.
4. **4 to 6 chapters** from what they really said. A few words each: clear, with a little curiosity. Start at 0:00, in order.
   No times in the transcript? List the chapters without times and tell them to add the times before publishing.

Keep each call to action to one short line, so the link is seen before "...more".

## Tracking links

Every video gets its own two links: one for line 1, one for line 2. They look like `theirsite.com/go/video-name`. That's how the
owner sees which video brought people in.

1. Find the video's card on YouTube > Videos (`videos`). No card yet? Add one with the final title (`video-add`).
2. Make both links with `link --video <card id> --title <title> --role focus` (then `--role offer`)
   `--destination <the real page>`. Asking again for the same video gives you the same link, so it's safe to repeat.
3. Use the `url` you get back. Open each one once to check it lands on the right page.

The link's name never changes, even if the title does, because it's already under the video. To send people somewhere new,
change the destination, never the link. Never delete one.

Be honest about what it counts. Clicks work for any page. New contacts and sales only show for pages on the owner's own
Solo OS site. For Skool, Gumroad or any other site, they compare the clicks with that site's own numbers.

**Not available yet** (no `/api/tracking-links`, or `url` is empty)? Use the normal links, say so in one line, and tell Fern by name.
Never invent a tracking link.

## Rules

- Only use what's in the transcript. No invented results.
- No hashtags, no keyword lists, no other links unless the owner asks.
- Their voice. No em dashes.

Save the finished description to the video's card with `video-save --id <card id> --tool description --file <file>`.
The script is in `solo-os-youtube/scripts/youtube-doc.mjs`; `solo-os-youtube` says how to run it.
