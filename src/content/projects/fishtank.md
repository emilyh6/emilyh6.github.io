---
title: FISHTANK
summary: "A C++ and OpenGL game shipped by a team of 6 in three months, with Sense-Think-Act NPC AI and Boids flocking."
tracks: [game, software]
primaryTrack: game
tier: feature
status: complete
role: "Team of 6, AI Engineer"
stack: [C++, OpenGL]
date: 2026-01-13
period: Spring 2026
highlights: [
    "Designed an extensible initialization schema for NPCs, maps, and levels.",
    "Built NPC AI on a Sense-Think-Act architecture, with Bezier curves and Boids flocking for fluid, emergent movement.",
    "Iterated on gameplay through structured peer feedback sessions throughout development."
  ]
trackOverrides:
  software:
    weight: 40
    blurb: "An extensible initialization schema and a Sense-Think-Act AI architecture in a C++ game built by a team of 6."
links:
  repo: https://github.com/Tuna-Studio-UBC/FishTank
# media:
#   video: [prompt: embed URL of your demo video, in the host's embed form]
cover:
   src: https://github.com/Tuna-Studio-UBC/FishTank/raw/main/doc/screenshots/spawns.png
   alt: mid gameplay screenshot, the player is being cornered by enemies
---
## Overview

FISHTANK is a complete game that a team of 6 shipped in a three-month cycle, written in C++ with OpenGL. It was an academic project for CPSC 427: Video Game Programming.

FISHTANK is a 2D top-down bullet-hell set in an aquatic map where players must be the last one standing in each level through wave after waves of enemies by dodging their attacks and shooting them back. Players are given stat upgrades between levels and may even encounter boss enemies in special levels.

## My Role

I specialized in the NPC AI, designing and implementing their Sense-Think-Act system, implementing A* pathfinding, and the data-driven system to configure data like name, health, speed, and behaviour pattern at compile time and used during initialization functions. This data-driven pattern was later adopted by my teammates for levels, pickups, and obstacles.

## The Challenge

My biggest challenge was incorporating Bezier Curves to the enemy movement. My team initially requested I implement it into every enemy type, but with the tight corridors of certain maps and the quick schedule of our milestones, I had a hard time finding a way to make every enemy move on Bezier Curves. So I compromised and created a single patrolling enemy type that circled the outer areas of the maps in a closed circuit of Bezier Curves, the curves calculated in the map initialization according to dimensions and wall pattern.

## How It Works

### NPC Behavior

NPC AI follows a Sense-Think-Act architecture across all 7 types. When a player enters their detection, they follow or attack depending on behaviour pattern and distance.

Stationary types: Turret and Urchin enemy types stay in one place and fire in the direction of player's last known location. Turrets fire a single pellet each time, Urchins fire in all eight directions.

Chasing types: Crabs, Isopods, and Dashers will first chase the player until the player is within sight, meaning no walls stand between the enemy and player. Crabs and Isopods both fire pellets as their attack pattern, only differing in stats like health and speed, while Dashers attack by "ramming" into the player, telegraphed with a colour change.

Linked types: Mother and Child are a special combo of enemy types where they must be spawned together. Mother follows a Bezier Curve in patrolling the outer areas of the map, while any number of Child enemies follow their assigned Mother using Boids to simulate flocking. Mother and Child do not have an attack pattern initially, with the exception of Child randomly firing a stray pellet in intervals, but when one has been killed by the player, the other adopts the Crab behaviour. This can be alarming for players that eliminated the Mother without eliminating any of her children first, unleashing a horde of chasing enemies into the map.

## Outcome

The team shipped a complete game within the three-month cycle. It scored 95/100, and players claim it is addicting.

## What I Would Change

If given more time, I'd like the chance to implement Bezier Curves to all enemies to simulate underwater movement better.