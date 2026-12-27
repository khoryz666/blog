---
title: Projects
summary: What I am building, and the weeks I worked on it
layout: projects
groups: [Deep work, Daily drivers, Side quests]
# The one list of projects. The home page, /projects and the bot in khoryz666/khoryz666 all read it.
# Keep it this flat: the bot reads "- key:" and the lines under it without a YAML library.
#   key      never change it: it names the water, and posts point at it with `project: key`
#   url      where the name links to. Without it the name links to repo, and without repo it is plain text
#   repo     owner/name, public repos only. A private one says `private: true` and its repo goes in the PRIVATE_REPOS secret
#   start    the year it starts, for something that has not
projects:
  - key: qorfinder
    group: Deep work
    name: QorFinder
    line: Finds contract clauses by meaning, fully offline.
    repo: khoryz666/qorfinder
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
    repo: khoryz666/nixos-config
  - key: android-config
    group: Daily drivers
    name: android-config
    line: My phone, kept in Git.
    repo: khoryz666/android-config
  - key: waypoint
    group: Daily drivers
    name: Waypoint
    line: Shows your whole day as one strip.
    repo: khoryz666/waypoint
  - key: ytcut
    group: Daily drivers
    name: ytcut
    line: A music player for the terminal.
    repo: khoryz666/ytcut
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
