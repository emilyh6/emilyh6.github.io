---
title: The Paw
summary: 2D top-down roguelite where upgrades come with balancing curses, built in Godot.
tracks: [game, software]
primaryTrack: game
tier: feature
status: complete
role: Solo Developer
stack: [Godot, GDScript]
date: 2026-10-06 
period: October 2026
highlights: [
    "Built a data-driven upgrade system on Godot Resources with weighted, level-gated pools, hidden curses, and prerequisite chains.",
    "Wrote a procedural enemy spawner that reads tilemap data and places weighted waves ahead of the player using forecasted velocity.",
    "Implemented 9 enemy types on an overridable base class, including ranged and poison variants and a scout that reports the player's position to an invulnerable bomber."
  ]
trackOverrides:
    software:
        weight: 60 
        blurb: "Data-driven upgrade and enemy-spawning systems built on Godot Resources, with weighted pools and prerequisite chains."
disclosure: All art, music, and SFX assets were sourced from itch.io
cover:
  src: ../../assets/projects/the-paw/title.png
  alt: The start screen to the game, featuring the title, a start game button, and an options button
links:
   play: https://bicyclebell.itch.io/the-paw
---
## Overview

The Paw is a 2D top-down roguelite where each upgrade comes with a balancing curse. I built it solo in four weeks for [Bound Jam 2026](https://itch.io/jam/bound-jam-2026) and shipped a browser build on itch.io before the deadline.

Jam theme taken from the official itch.io page: 
> EXPECT THE UNEXPECTED: 
> Nothing has to be quite what it seems. Surprise your players, twist a familiar idea, or take your game somewhere they never saw coming. Combine the theme with Halloween and interpret it your way—spooky, funny, mysterious, or completely bizarre.

## My Role

Solo developer: design, programming, and shipping.

All art, music, and SFX were sourced from free licensed asset packs. Find full list of credits [here](https://bicyclebell.itch.io/the-paw).

## The Challenge

Enemy spawning was the toughest part of the project as I had initially anticipated different map shapes and sizes and thus wanted to make spawning not dependent on the dimensions of my testing map. I also wanted to stagger in waves instead of spawning all enemies at once to keep the game from having to compute physics of enemies the player won't encounter for a while. This meant creating a spawner that took in the map dimensions and tiles occupied by trees, sectioned off an area based on the available distance and number of waves set to the level, and the player's projected position to responsively spawn enemies in the player's path without slipping into either extremes of being easily avoidable or impossible to get through.

## How It Works

### Upgrades and Curses

Upgrades are data, not code. I created Godot Resources that support stat modifiers, flags, heals, and new enemy types, drawn from weighted, level-gated pools. Each upgrade is assigned a positive (a boon) and negative (a curse) outcome, with the curse hidden until the player has picked the card. Once unveiled, the curse remains displayed in every subsequent showing of the card for the player, across levels and runs.

![Three choices are presented, each with an uprade and a hidden curse](../../assets/projects/the-paw/choices.png)

### Enemy Spawning

The spawner reads tilemap data to avoid invalid placements and positions weighted waves ahead of the player using a projected position derived from the current velocity. Each enemy has its own weight, and each level has per-enemy caps.

### Enemies

Nine enemy types share an overridable base class, including ranged and poison variants and a scout that reports the player's position to an invulnerable bomber.

![Player fights a horde of enemies](../../assets/projects/the-paw/gameplay.png)

## Outcome

Shipped as a browser build on itch.io within the four-week jam.

## What I Would Change

Better balancing of the upgrades. Currently, some upgrades modify the player's speed, which can drastically change the difficulty of the game from impossible to boringly easy with a single choice. In the future, I'd pay more attention to how the stat modifiers affect gameplay rather than just checking the change is visible.