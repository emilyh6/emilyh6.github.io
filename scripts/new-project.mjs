import { existsSync, writeFileSync } from 'node:fs';

const slug = process.argv[2];
if (!slug || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
    console.error('Usage: npm run new:project -- my-project-slug')
    console.error('Lowercase letters, digits, and hyphens only. The slug becomes the permanent URL.')
    process.exit(1)
}

const file = `src/content/projects/${slug}.md`
if (existsSync(file)) {
    console.error(`${file} already exists`)
    process.exit(1)
}

const template = `---
title: TODO
summary: TODO
tracks: [software]
primaryTrack: software
tier: secondary
status: complete # TODO confirm
role: TODO
stack: [TODO]
date: 2000-01-01 # TODO real date, used for sorting
period: TODO
highlights: []
# disclosure: Starter code, provided assets, or team split, if any.
# cover:
#   src: ../../assets/projects/${slug}/cover.png
#   alt: TODO
# media: if any
# links:
#   repo: https://github.com/...
---
## Overview

TODO: What is it, in two or three sentences? What should the visitor try or look at first?

## My role

TODO: Team size, duration, what you owned. State what was provided to you (starter code, assets) and what you built.

## The challenge

TODO: The hardest or most interesting problem, and why it was hard.

## How it works

TODO: The key decisions and structure. Use ### subsections per area, and include one image, diagram, or short code excerpt.

## Outcome

TODO: What shipped or what state it is in. Numbers only from your resume.

## What I would change

TODO: An honest retrospective.
`

writeFileSync(file, template)
console.log(`Created ${file}`)