const isEl = (n, tag) => n && n.type === 'element' && (!tag || n.tagName === tag)
const isBlank = (n) => n.type === 'text' && !n.value.trim()

function imagesOf(node) {
    if (!isEl(node, 'p')) {
        return null
    }
    const kids = node.children.filter((c) => !isBlank(c))
    return kids.length > 0 && kids.every((c) => isEl(c, 'img')) ? kids : null
}

const figure = (img) => ({
    type: 'element',
    tagName: 'figure',
    properties: { className: ['wu-figure'] },
    children: [img],
})

export function buildSection(heading, nodes) {
    const items = [heading, ...nodes.filter((n) => !isBlank(n))]
    const out = []
    const media = []
    let blocks = 0

    for (const item of items) {
        const imgs = imagesOf(item)
        if (!imgs) {
            out.push(item)
            blocks += 1
            continue
        }
        const prev = media[media.length - 1]
        if (prev && prev.el === out[out.length - 1]) {
            prev.el.children.push(...imgs.map(figure))
            continue
        }
        const el = {
            type: 'element',
            tagName: 'div',
            properties: { className: ['wu-media'] },
            children: imgs.map(figure),
        }
        out.push(el);
        media.push({ el, blocksBefore: blocks });
    }

    media.forEach((m, i) => {
        const start = Math.max(1, m.blocksBefore)
        const next = media[i + 1] ? Math.max(1, media[i + 1].blocksBefore) : blocks + 1
        m.el.properties.style = `--row-start: ${start}; --row-span: ${Math.max(1, next - start)}`
    })

    return {
        type: 'element',
        tagName: 'section',
        properties: { className: ['wu-section'], ...(media.length ? { dataMedia: '' } : {}) },
        children: out,
    }
}

export default function rehypeSections() {
    return (tree) => {
        const out = []
        let heading = null
        let nodes = []
        const flush = () => {
            if (heading) {
                out.push(buildSection(heading, nodes))
            }
            heading = null
            nodes = []
        }
        for (const child of tree.children) {
            if (isEl(child, 'h2')) {
                flush()
                heading = child
            } else if (heading) {
                nodes.push(child)
            } else {
                out.push(child)
            }
        }
        flush()
        tree.children = out
    }
}