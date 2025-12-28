/**
 * Unicode Mathematical Alphanumeric Symbols for text styling
 * 
 * Bold: U+1D400-1D7FF (Mathematical Bold)
 * Italic: U+1D434-1D4D1 (Mathematical Italic)
 * Bold Italic: U+1D468-1D4E9 (Mathematical Bold Italic)
 * 
 * Example test:
 * - "Hello" (bold) => "𝐇𝐞𝐥𝐥𝐨"
 * - "World" (italic) => "𝑊𝑜𝑟𝑙𝑑"
 * - "Test" (boldItalic) => "𝑻𝒆𝒔𝒕"
 */

type TextStyle = 'plain' | 'bold' | 'italic' | 'boldItalic'

// Unicode offsets
const BOLD_OFFSET_UPPER = 0x1D400 // A
const BOLD_OFFSET_LOWER = 0x1D41A // a
const BOLD_OFFSET_DIGIT = 0x1D7CE // 0

const ITALIC_OFFSET_UPPER = 0x1D434 // A
const ITALIC_OFFSET_LOWER = 0x1D44E // a
// Digits not supported in italic, keep as-is

const BOLD_ITALIC_OFFSET_UPPER = 0x1D468 // A
const BOLD_ITALIC_OFFSET_LOWER = 0x1D482 // a
// Digits not supported in boldItalic, keep as-is

/**
 * Stylize a single character using Unicode Mathematical Alphanumeric Symbols
 * Only supports A-Z, a-z, 0-9. Accented characters and other symbols are returned unchanged.
 */
export function stylizeChar(ch: string, style: TextStyle): string {
  if (style === 'plain') {
    return ch
  }

  const code = ch.charCodeAt(0)

  // A-Z (65-90)
  if (code >= 65 && code <= 90) {
    const offset = code - 65
    switch (style) {
      case 'bold':
        return String.fromCharCode(BOLD_OFFSET_UPPER + offset)
      case 'italic':
        return String.fromCharCode(ITALIC_OFFSET_UPPER + offset)
      case 'boldItalic':
        return String.fromCharCode(BOLD_ITALIC_OFFSET_UPPER + offset)
    }
  }

  // a-z (97-122)
  if (code >= 97 && code <= 122) {
    const offset = code - 97
    switch (style) {
      case 'bold':
        return String.fromCharCode(BOLD_OFFSET_LOWER + offset)
      case 'italic':
        return String.fromCharCode(ITALIC_OFFSET_LOWER + offset)
      case 'boldItalic':
        return String.fromCharCode(BOLD_ITALIC_OFFSET_LOWER + offset)
    }
  }

  // 0-9 (48-57) - only supported in bold
  if (code >= 48 && code <= 57 && style === 'bold') {
    const offset = code - 48
    return String.fromCharCode(BOLD_OFFSET_DIGIT + offset)
  }

  // For italic/boldItalic digits, or any other character, return unchanged
  return ch
}

/**
 * Stylize a text string character by character
 */
export function stylizeText(text: string, style: TextStyle): string {
  return text
    .split('')
    .map((ch) => stylizeChar(ch, style))
    .join('')
}

/**
 * Determine text style from TipTap marks array
 */
export function styleFromMarks(marks?: { type: string }[]): TextStyle {
  if (!marks || marks.length === 0) {
    return 'plain'
  }

  const hasBold = marks.some((m) => m.type === 'bold')
  const hasItalic = marks.some((m) => m.type === 'italic')

  if (hasBold && hasItalic) {
    return 'boldItalic'
  }
  if (hasBold) {
    return 'bold'
  }
  if (hasItalic) {
    return 'italic'
  }

  return 'plain'
}

