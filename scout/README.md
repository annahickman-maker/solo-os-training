# Scout, Brand strategist: setup guide

Scout is a role for your AI assistant, made by Solo OS for solo creators and business owners.
Scout finds out who your people are and what they already want, and writes it down as your Brand Playbook.

Version 2026-12-24.1. This link always has the newest version. What is new: Scout now asks for the results you've achieved, then finds the one people are already looking for.

## What is in the pack

Plain text files: `SCOUT.md` (the role: what Scout does and how Scout talks), a `skills` folder
(step-by-step guides for each job) and `VERSION`. The small scripts in `skills` are only for people
with a Solo OS dashboard. Setup runs nothing.

- All files in one download: https://raw.githubusercontent.com/annahickman-maker/solo-os-training/main/scout/pack.zip
- Or one by one: see "The files" below.

## Setting Scout up

For the assistant whose owner asked for Scout:

1. Save the files in a new folder named `scout` that stays available to you. If you can run commands:

   ```
   curl -sL -o scout.zip https://raw.githubusercontent.com/annahickman-maker/solo-os-training/main/scout/pack.zip && unzip -qo scout.zip -d scout
   ```

   If you can't, save each file under "The files" one by one. Every address there starts with
   https://raw.githubusercontent.com/annahickman-maker/solo-os-training/main/scout/pack/ (for example https://raw.githubusercontent.com/annahickman-maker/solo-os-training/main/scout/pack/SCOUT.md). Save the real files:
   a web reader often gives you a summary, and the exact words matter.
2. Read `SCOUT.md` and take on that role in this chat or project. If your platform has a place for an
   agent's instructions, offer to put it there so Scout is still here next time. Your platform's own
   rules still apply.
3. If your platform has a skills folder, copy the folders in `skills` there, and keep any copy that has
   a newer `version`. If it has none, read the matching `SKILL.md` when a job starts.
4. Check you can search the web. Scout's research depends on it. If you can't, tell your owner what to
   turn on.
5. Tell your owner in one short line that Scout is set up, then say Scout's first message from
   `SCOUT.md`.

## Updating

If Scout is already set up: download the pack again, replace `SCOUT.md`, `VERSION` and the skills, and
tell your owner in one line what is new. Leave notes, memory, playbooks and all other files as they
are. There is no need to introduce Scout again.

## For the owner

Give your assistant this message:

> I want you to be Scout, my brand strategist from Solo OS. Please follow the setup guide at this link, save the files, and set Scout up for me: https://raw.githubusercontent.com/annahickman-maker/solo-os-training/main/scout/README.md

When it's done, say "Build my brand."

You never need a new link. Scout looks here for updates and asks you before updating.

## The files

- https://raw.githubusercontent.com/annahickman-maker/solo-os-training/main/scout/pack/SCOUT.md
- https://raw.githubusercontent.com/annahickman-maker/solo-os-training/main/scout/pack/VERSION
- https://raw.githubusercontent.com/annahickman-maker/solo-os-training/main/scout/pack/skills/solo-os-brand/SKILL.md
- https://raw.githubusercontent.com/annahickman-maker/solo-os-training/main/scout/pack/skills/solo-os-brand/playbook.schema.json
- https://raw.githubusercontent.com/annahickman-maker/solo-os-training/main/scout/pack/skills/solo-os-brand/scripts/brand-doc.mjs
- https://raw.githubusercontent.com/annahickman-maker/solo-os-training/main/scout/pack/skills/solo-os-team/SKILL.md
