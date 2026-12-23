const MAX_BODY_CHARS = 4800
const BODY_INTRO_CHARS = 1200
const SAMPLE_CHARS = 360

function makeSearchExcerpt (body) {
  if (body.length <= MAX_BODY_CHARS) return body

  const excerptParts = [body.slice(0, BODY_INTRO_CHARS)]
  const sampleCount = Math.floor((MAX_BODY_CHARS - BODY_INTRO_CHARS) / SAMPLE_CHARS)
  const searchableLength = body.length - BODY_INTRO_CHARS

  for (let index = 0; index < sampleCount; index++) {
    const midpoint = BODY_INTRO_CHARS + searchableLength * (index + 1) / (sampleCount + 1)
    const start = Math.max(BODY_INTRO_CHARS, Math.min(body.length - SAMPLE_CHARS, Math.floor(midpoint - SAMPLE_CHARS / 2)))
    excerptParts.push(body.slice(start, start + SAMPLE_CHARS))
  }

  return excerptParts.join(' ')
}

function decodeHtmlEntities (text) {
  const named = {
    amp: '&',
    apos: "'",
    gt: '>',
    lt: '<',
    nbsp: ' ',
    quot: '"'
  }

  return text.replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (entity, value) => {
    if (value[0] === '#') {
      const hex = value[1]?.toLowerCase() === 'x'
      const code = Number.parseInt(value.slice(hex ? 2 : 1), hex ? 16 : 10)
      return Number.isFinite(code) ? String.fromCodePoint(code) : ' '
    }

    return named[value.toLowerCase()] || ' '
  })
}

function toPlainText (html) {
  return decodeHtmlEntities(String(html || '')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<(pre|code|script|style|mjx-container)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, ' ')
    .replace(/<[^>]*>/g, ' '))
    .replace(/\\\[[\s\S]*?\\\]|\\\([\s\S]*?\\\)|\$\$[\s\S]*?\$\$|(?<![\\\w$])\$(?!\s)[^\n$]+?(?<!\s)\$(?!\d)/g, ' ')
    .replace(/\\[a-zA-Z]+\*?(?:\[[^\]]*\])?/g, ' ')
    .replace(/[{}_^]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function extractHeadings (html) {
  return [...String(html || '').matchAll(/<h[1-6]\b[^>]*>([\s\S]*?)<\/h[1-6]>/gi)]
    .map(match => toPlainText(match[1]))
    .filter(Boolean)
    .join(' ')
}

function normalizeUrl (url) {
  return decodeURIComponent(String(url || '')).replace(/\/{2,}/g, '/')
}

hexo.extend.filter.register('after_init', function () {
  const originalGenerator = hexo.extend.generator.get('json')
  if (!originalGenerator) return

  hexo.extend.generator.register('json', function (locals) {
    return Promise.resolve(originalGenerator.call(this, locals)).then(generated => {
      const postsByUrl = new Map()

      locals.posts.each(post => {
        postsByUrl.set(normalizeUrl(hexo.config.root + post.path), post)
      })

      const entries = JSON.parse(generated.data).map(entry => {
        const post = postsByUrl.get(normalizeUrl(entry.url))
        if (!post) return { ...entry, content: toPlainText(entry.content).slice(0, MAX_BODY_CHARS) }

        const metadata = [
          post.description,
          ...(post.tags || []).map(tag => tag.name),
          ...(post.categories || []).map(category => category.name)
        ].filter(Boolean).join(' ')
        const plainBody = toPlainText(post.content)
        const headings = extractHeadings(post.content)
        const body = makeSearchExcerpt(plainBody)

        return {
          title: entry.title,
          url: entry.url,
          tags: (post.tags || []).map(tag => tag.name),
          categories: (post.categories || []).map(category => category.name),
          content: toPlainText(`${metadata} ${headings} ${body}`)
        }
      })

      return { ...generated, data: JSON.stringify(entries) }
    })
  })
})
