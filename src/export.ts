import { Parser } from 'json2csv';

export function exportUsers(rows: unknown[]): string {
  const parser = new Parser({ fields: ['email', 'phone', 'plan'] });
  return parser.parse(rows);
}
