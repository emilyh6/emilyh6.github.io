---
title: Minesweeper
summary: "A web Minesweeper clone in JavaScript with flood-fill reveal, saved statistics, and customizable key bindings."
tracks: [web]
primaryTrack: web
tier: minor
status: complete
role: Solo Developer
stack: [JavaScript, HTML, CSS]
date: 2024-04-01
period: Apri 2024
highlights: [
    "Implemented recursive flood-fill to clear regions of zero-neighbour tiles, with randomized mine placement and neighbour-count propagation to generate valid boards.",
    "Built a statistics system that tracks, stores, and displays scores and completion times across sessions.",
    "Developed an animated, responsive frontend with customizable key bindings."
  ]
cover:
  src: ../../assets/projects/minesweeper/large-map.png
  alt: large minesweeper grid opened with some flags placed
media:
  demo: https://emilyh6.github.io/minesweeper/
  demoRatio: "4 / 3"
  minWidth: lg
links:
  repo: https://github.com/emilyh6/minesweeper
  site: https://emilyh6.github.io/minesweeper/
---
## Overview

A browser Minesweeper clone built with plain JavaScript, HTML, and CSS.

The game features three board sizes: 8x8, 16x16, and 32x16.

## My role

Solo developer. Tiles and flag assets were sourced from free liscenses and necessary credits are listed [here](https://github.com/emilyh6/minesweeper).

## How It Works

### Board Generation and Reveal

Mines are placed randomly, and neighbour counts propagate from each mine to produce valid boards. Selecting a tile with zero neighbouring mines triggers a recursive flood-fill that clears the connected region.

The board is generated on first click, so players never hit a mine on their first click.

![small minesweeper grid opened](../../assets/projects/minesweeper/small-map.png)

### Statistics

A statistics system tracks, stores, and displays player score and completion time within a run. The data is stored locally and currently isn't persistent beyond the session.

![losing screen reporting flags placed and offering grid regeneration](../../assets/projects/minesweeper/lost.png)

### Interface

An animated, responsive frontend with a customizable key binding for toggling between flagging and sweeping, allowing for players to choose the key they are most comfortable with during play. There are also options to toggle art assets off in favour of simple shapes and colours.

![a simple settings panel offering keybinding and asset toggling](../../assets/projects/minesweeper/settings.png)

## Outcome

The game is a very simple and basic clone. It was my first personal project and gave me an opportunity to use practices and algorithms I've been learning in my courses. If I were to do the project again, I'd work to make the mine generation more tuned to the player's first click so there is always a valid start on first click. I'd also build a way to store scoring and display past performances for players to compare.