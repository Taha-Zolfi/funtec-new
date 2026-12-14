// Keep literals and comments intact; never rewrite numeric comparisons as booleans.
export function convertToPostgreSQL(sql, params = []) {
  if (params == null) params = [];
  const values = Array.isArray(params) ? params : [params];
  let index = 0;
  const tokens = /('(?:''|[^'])*'|"(?:""|[^"])*"|\$(\w*)\$[\s\S]*?\$\2\$|--[^\n]*|\/\*[\s\S]*?\*\/)|(\?)|\b(is_active|is_featured)\s*(=|<>)\s*([01])\b/g;
  const converted = sql.replace(tokens, (match, quoted, _tag, placeholder, column, operator, boolean) => placeholder ? `$${++index}` : column ? `${column} ${operator} ${boolean === '1' ? 'true' : 'false'}` : match);
  if (index && /\$\d+/.test(sql)) throw new Error('Mixed SQL placeholder styles are not supported');
  if (index && index !== values.length) throw new Error('SQL parameter count mismatch');
  return { sql: converted, params: values };
}
