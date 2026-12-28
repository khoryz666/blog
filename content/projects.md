---
title: Projects
summary: What I am building, and the weeks I worked on it
layout: projects
groups: [Deep work, Daily drivers, Side quests]
# Nothing needs adding here for a public repo of mine: it joins the last group by itself, with its description from GitHub, once it
# has 10 commits in 26 weeks. It leaves when it is archived, has no description, or rests that long.
# This list is for the rest: private and team repos, and those that deserve their own words or group.
# The home page, /projects and the bot in khoryz666/khoryz666 all read it.
# Keep it this flat: the bot reads "- key:" and the lines under it without a YAML library.
#   key      the name of its GitHub repo in small letters, whoever owns it. The bot finds the repo by it, and posts point at it
#            with `project: key`
#   url      where the name links to. Without it the name links to my repo of that name
#   private  true when the repo is private, so the name is plain text unless it has a url
#   start    the year it starts, for something that has not
projects:
  - key: qorfinder
    group: Deep work
    name: QorFinder
    line: Finds contract clauses by meaning, fully offline.
  - key: kefos
    group: Deep work
    name: KEFOS
    line: Costs and plans pipe cutting for a factory.
    url: https://kefos.kyodo-eng.com
    private: true
  - key: jelas
    group: Deep work
    name: Jelas
    line: Shop software for opticians.
    private: true
  - key: nixos-config
    group: Daily drivers
    name: nixos-config
    line: My entire desktop, rebuilt with two commands.
  - key: android-config
    group: Daily drivers
    name: android-config
    line: My phone, kept in Git.
  - key: waypoint
    group: Daily drivers
    name: Waypoint
    line: Shows your whole day as one strip.
  - key: ytcut
    group: Daily drivers
    name: ytcut
    line: A music player for the terminal.
  - key: the-monster
    group: Side quests
    name: The Monster
    line: Five players against one monster.
    private: true
  - key: kata-research
    group: Side quests
    name: Kata research
    line: A research project.
    private: true
    start: 2027
---
