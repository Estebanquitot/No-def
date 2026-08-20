export type TokenType =
  | 'keyword'
  | 'type'
  | 'number'
  | 'string'
  | 'comment'
  | 'preprocessor'
  | 'function'
  | 'operator'
  | 'punctuation'
  | 'identifier'
  | 'plain';

export interface Token {
  type: TokenType;
  value: string;
}

const KEYWORDS = new Set([
  'break', 'switch', 'case', 'default', 'return', 'if', 'else', 'for', 'while',
  'do', 'continue', 'goto', 'const', 'static', 'struct', 'class', 'public',
  'private', 'protected', 'namespace', 'using', 'template', 'typename', 'new',
  'delete', 'this', 'true', 'false', 'nullptr', 'sizeof', 'throw', 'try',
  'catch', 'virtual', 'override', 'enum', 'union', 'extern', 'inline',
]);

const TYPES = new Set([
  'int', 'char', 'float', 'double', 'void', 'bool', 'long', 'short', 'unsigned',
  'signed', 'auto', 'string', 'wchar_t', 'size_t', 'uint8_t', 'uint16_t',
  'uint32_t', 'uint64_t', 'int8_t', 'int16_t', 'int32_t', 'int64_t',
]);

export function tokenizeCpp(code: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  const n = code.length;

  while (i < n) {
    const ch = code[i];

    // Whitespace
    if (ch === ' ' || ch === '\t' || ch === '\r') {
      let j = i;
      while (j < n && (code[j] === ' ' || code[j] === '\t' || code[j] === '\r')) j++;
      tokens.push({ type: 'plain', value: code.slice(i, j) });
      i = j;
      continue;
    }

    // Newline (keep as plain so we can split later)
    if (ch === '\n') {
      tokens.push({ type: 'plain', value: '\n' });
      i++;
      continue;
    }

    // Preprocessor (#...)
    if (ch === '#') {
      let j = i;
      while (j < n && code[j] !== '\n') j++;
      tokens.push({ type: 'preprocessor', value: code.slice(i, j) });
      i = j;
      continue;
    }

    // Line comment
    if (ch === '/' && code[i + 1] === '/') {
      let j = i;
      while (j < n && code[j] !== '\n') j++;
      tokens.push({ type: 'comment', value: code.slice(i, j) });
      i = j;
      continue;
    }

    // Block comment
    if (ch === '/' && code[i + 1] === '*') {
      let j = i + 2;
      while (j < n && !(code[j] === '*' && code[j + 1] === '/')) j++;
      j = Math.min(n, j + 2);
      tokens.push({ type: 'comment', value: code.slice(i, j) });
      i = j;
      continue;
    }

    // String literal
    if (ch === '"') {
      let j = i + 1;
      while (j < n && code[j] !== '"') {
        if (code[j] === '\\') j++;
        j++;
      }
      j = Math.min(n, j + 1);
      tokens.push({ type: 'string', value: code.slice(i, j) });
      i = j;
      continue;
    }

    // Char literal
    if (ch === "'") {
      let j = i + 1;
      while (j < n && code[j] !== "'") {
        if (code[j] === '\\') j++;
        j++;
      }
      j = Math.min(n, j + 1);
      tokens.push({ type: 'string', value: code.slice(i, j) });
      i = j;
      continue;
    }

    // Number
    if (ch >= '0' && ch <= '9') {
      let j = i;
      while (j < n && /[0-9a-fA-FxX._]/.test(code[j])) j++;
      tokens.push({ type: 'number', value: code.slice(i, j) });
      i = j;
      continue;
    }

    // Identifier / keyword
    if (/[a-zA-Z_]/.test(ch)) {
      let j = i;
      while (j < n && /[a-zA-Z0-9_]/.test(code[j])) j++;
      const word = code.slice(i, j);
      // Check if followed by ( => function call
      let k = j;
      while (k < n && (code[k] === ' ' || code[k] === '\t')) k++;
      const isCall = code[k] === '(';
      if (KEYWORDS.has(word)) tokens.push({ type: 'keyword', value: word });
      else if (TYPES.has(word)) tokens.push({ type: 'type', value: word });
      else if (isCall && word !== 'if' && word !== 'for' && word !== 'while' && word !== 'switch' && word !== 'return') tokens.push({ type: 'function', value: word });
      else tokens.push({ type: 'identifier', value: word });
      i = j;
      continue;
    }

    // Operators
    if ('+-*/%=<>!&|^~?:.'.includes(ch)) {
      let j = i;
      while (j < n && '+-*/%=<>!&|^~?:.'.includes(code[j])) j++;
      tokens.push({ type: 'operator', value: code.slice(i, j) });
      i = j;
      continue;
    }

    // Punctuation
    if ('{}()[];,'.includes(ch)) {
      tokens.push({ type: 'punctuation', value: ch });
      i++;
      continue;
    }

    // Fallback
    tokens.push({ type: 'plain', value: ch });
    i++;
  }

  return tokens;
}

export const TOKEN_COLORS: Record<TokenType, string> = {
  keyword: '#ff4d8d',
  type: '#00e5ff',
  number: '#ffb800',
  string: '#00ff9d',
  comment: '#5a6488',
  preprocessor: '#7c5cff',
  function: '#00e5ff',
  operator: '#ff6b3d',
  punctuation: '#8b96b8',
  identifier: '#e6ecff',
  plain: '#e6ecff',
};
