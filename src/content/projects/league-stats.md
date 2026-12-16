---
title: Dance League Statistics Platform
summary: "Competition statistics platform: a 16-table relational schema and REST API behind ECharts visualizations, in C# and React."
tracks: [web, software]
primaryTrack: web
tier: feature
status: in-development
role: Solo Developer
stack: [C#, ASP.NET, EF Core, SQLite, React, TypeScript, ECharts]
skills: [testing]
date: 2026-11-17
period: November 2026 to present
highlights: [
    "Designed a 16-table relational schema for a two-round competition format.",
    "Built a REST API with 30 DTO-based contracts and a flat per-performance facts endpoint for browser-side aggregation.",
    "Implemented ECharts line, pie, and boxplot visualizations with team and category comparison."
  ]
trackOverrides:
  software:
    blurb: "A 16-table schema, a 30-contract REST API, and a 163-test xUnit suite behind an ECharts frontend."
    highlights: [
        "Designed a 16-table relational schema for a two-round competition format, enforced with composite foreign keys, check constraints, and partial unique indexes.",
        "Wrote a deterministic seeder with 10,000+ rows and an xUnit suite of 163 tests, including answer-key integration tests that caught schema and seeding defects.",
        "Built a REST API with 30 DTO-based contracts, a pure scoring calculator, and a flat per-performance facts endpoint."
      ]
  web:
    blurb: "React and TypeScript frontend with ECharts line, pie, and boxplot views, a shared light and dark theme, and tested aggregation logic."
    highlights: [
        "Implemented ECharts line, pie, and boxplot charts for score progression, fan-vote distribution, and score spread across time and scoring category.",
        "Built a light and dark theme shared across the app and every chart.",
        "Wrote chart aggregation as pure TypeScript functions covered by 47 Vitest cases."
    ]
links:
  repo: https://github.com/emilyh6/dance-league-stats-showcase
cover:
   src: https://github.com/emilyh6/dance-league-stats-showcase/raw/main/docs/screenshots/01-season-comparison.png
   alt: a chart view of a season's performance across teams
---
## Overview

A statistics platform for a dance league with a two-round competition format: a relational database and REST API behind interactive charts of scores, fan votes, and comparisons.

This project seeks to allow fans to follow their favourite teams' progression through seasons and compare scoring between score categories or teams scoring.

## My Role

I developed this project solo, from designing the data models and writing DTOs to separate API contracts from database entities, to building the user interface and integrating Echarts views.

## The Challenge

The hardest part of this project is keeping the scoring rules consistent while the data is in partial states. Though I'm modeling from a real league's formatting, rules and constraints built into the backend are largely my interpretation of the competition from a viewer's perspective. Thus, a series can be complete with judge sheets, complete with published averages only, round 1 only, or scheduled with matchups only. Every query and page has to handle all four.

## How It Works

### Data Model

A 16-table relational schema, managed with EF Core migrations. Integrity is enforced in the database with composite foreign keys, check constraints, and partial unique indexes.

Composite foreign keys and check constraints guard the round shape. For example, round 1 sets need an opponent, round 2 sets do not. The constraints also guard score ranges, one championship per season, and roster consistency.

![diagram of the database schema](../../assets/projects/league-stats/GDL_Database_Schema.drawio.png)

### Testing

A deterministic seeder generates 10,000+ rows of test data. An xUnit suite of 163 tests includes answer key integration tests for those rows of seeded data that caught schema and seeding defects. One such defect was a seeded row in Series not labeling the type correctly, registering it as a Regular Series instead of a Championship Series and causing score calculations to be incorrect.

### API

A REST API with 30 DTO-based contracts, a pure scoring calculator, and a flat per-performance facts endpoint that lets the browser aggregate chart data.

I chose to aggregate in browser instead of on the server so that each chart view doesn't require a new fetch to the backend. Since the dataset is projected to remain relatively small, this produces faster loadtimes and doesn't sacrifice accuracy.

### Frontend

React and TypeScript with ECharts line charts for score progression and comparison, pie charts for fan-vote distribution, and boxplots for score averages and distribution across time and scoring category. A light and dark theme is shared across the app and all charts, and the aggregation logic is pure TypeScript covered by 47 Vitest cases.

![the distribution view in light mode](../../assets/projects/league-stats/light-mode.png)
![the distribution view in dark mode](../../assets/projects/league-stats/dark-mode.png)