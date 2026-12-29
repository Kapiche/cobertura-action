// Markdown characters that need escaping inside a table cell. Limited to
// the set that (a) breaks the table itself, (b) enables link/HTML/entity
// injection, or (c) was already escaped by previous versions of this
// function. `.`, `!`, `+`, `-` etc. are not included because they only have
// markdown meaning at line-start, which can't happen inside a cell.
const MARKDOWN_SPECIAL = /([\\`*_~#<>|[\]()&])/g;

// GitHub turns bare URLs, email addresses and @mentions into links even when
// they contain no markdown syntax, and backslash escapes don't prevent it. An
// empty HTML comment renders as nothing but splits the text so they don't match.
const BREAK = "<!-- -->";

export function escapeMarkdown(string) {
  // Newlines in a table cell break the whole row, so collapse them rather
  // than escape them.
  // A lone \r is a line ending in markdown too.
  return string
    .replace(/\r\n?|\n/g, " ")
    .replace(MARKDOWN_SPECIAL, "\\$1")
    .replace(/@/g, `@${BREAK}`)
    .replace(/:\/\//g, `:${BREAK}//`)
    .replace(/(www)\./gi, `$1${BREAK}.`);
}
