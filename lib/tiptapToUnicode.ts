import { stylizeText, styleFromMarks } from './unicodeStyle'

interface TipTapNode {
  type?: string
  content?: TipTapNode[]
  text?: string
  marks?: { type: string }[]
  attrs?: Record<string, any>
}

interface TipTapDoc {
  type?: string
  content?: TipTapNode[]
}

/**
 * Convert TipTap JSON document to Unicode-styled plain text
 */
export function tiptapJsonToUnicodeText(doc: TipTapDoc): string {
  if (!doc.content || doc.content.length === 0) {
    return ''
  }

  const parts: string[] = []

  for (const node of doc.content) {
    const converted = convertNode(node)
    if (converted) {
      parts.push(converted)
    }
  }

  // Normalize: max 2 newlines in a row, trim
  return parts
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

function convertNode(node: TipTapNode): string {
  const nodeType = node.type || ''
  
  switch (nodeType) {
    case 'paragraph':
      return convertParagraph(node) + '\n\n'

    case 'heading':
      // Treat heading as paragraph (no special styling)
      return convertParagraph(node) + '\n\n'

    case 'bulletList':
      return convertBulletList(node)

    case 'orderedList':
      return convertOrderedList(node)

    case 'blockquote':
      return convertBlockquote(node)

    case 'hardBreak':
      return '\n'

    case 'text':
      // This should be handled within inline content
      const style = styleFromMarks(node.marks)
      return stylizeText(node.text || '', style)

    default:
      // For unknown types, try to process content if available
      if (node.content) {
        return node.content.map(convertNode).join('')
      }
      return ''
  }
}

function convertParagraph(node: TipTapNode): string {
  if (!node.content || node.content.length === 0) {
    return ''
  }

  return node.content.map(convertInlineNode).join('')
}

function convertInlineNode(node: TipTapNode): string {
  if (node.type === 'text') {
    const style = styleFromMarks(node.marks)
    return stylizeText(node.text || '', style)
  }

  if (node.type === 'hardBreak') {
    return '\n'
  }

  // Handle other inline nodes (links, etc.)
  if (node.content) {
    return node.content.map(convertInlineNode).join('')
  }

  return ''
}

function convertBulletList(node: TipTapNode): string {
  if (!node.content) {
    return ''
  }

  const items: string[] = []
  for (const listItem of node.content) {
    if (listItem.type === 'listItem' && listItem.content) {
      const itemText = listItem.content.map(convertNode).join('').trim()
      if (itemText) {
        items.push('• ' + itemText)
      }
    }
  }

  return items.join('\n') + '\n\n'
}

function convertOrderedList(node: TipTapNode): string {
  if (!node.content) {
    return ''
  }

  const items: string[] = []
  let index = 1

  for (const listItem of node.content) {
    if (listItem.type === 'listItem' && listItem.content) {
      const itemText = listItem.content.map(convertNode).join('').trim()
      if (itemText) {
        items.push(`${index}. ${itemText}`)
        index++
      }
    }
  }

  return items.join('\n') + '\n\n'
}

function convertBlockquote(node: TipTapNode): string {
  if (!node.content) {
    return ''
  }

  const content = node.content.map(convertNode).join('').trim()
  if (!content) {
    return ''
  }

  // Prefix each line with "> "
  const lines = content.split('\n')
  return lines.map((line) => (line ? `> ${line}` : '')).join('\n') + '\n\n'
}

