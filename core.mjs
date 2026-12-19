export function parsePairs(text) {
  if (typeof text !== 'string') throw new TypeError('Enter a list of user pairs.');
  if (text.length > 12000) throw new RangeError('Keep the worksheet under 12,000 characters.');
  const lines = text.split(/\r?\n/).map((line, i) => ({line: line.trim(), number: i + 1})).filter(x => x.line);
  if (lines.length > 24) throw new RangeError('Use at most 24 user pairs.');
  const seen = new Set();
  return lines.map(({line, number}) => {
    const parts = line.split(',').map(x => x.trim());
    if (parts.length !== 4) throw new Error(`Line ${number}: use local user, remote host, remote user, auxiliary count.`);
    const [local, host, remote, count] = parts;
    if ([local, host, remote].some(x => !x || x.length > 60 || /[\x00-\x1f\x7f]/.test(x))) throw new Error(`Line ${number}: names must contain 1–60 printable characters.`);
    if (!/^\d+$/.test(count) || Number(count) > 63) throw new Error(`Line ${number}: auxiliary count must be a whole number from 0 to 63.`);
    const key = JSON.stringify([local, host, remote]);
    if (seen.has(key)) throw new Error(`Line ${number}: this user pair already has a primary connection. Combine its auxiliary count in one row.`);
    seen.add(key);
    return {local, host, remote, auxiliary: Number(count)};
  });
}
export function planConnections(text) {
  const pairs = parsePairs(text);
  const hosts = [...new Set(pairs.map(p => p.host))];
  const primary = pairs.length, auxiliary = pairs.reduce((sum, p) => sum + p.auxiliary, 0), control = hosts.length;
  const connections = primary + auxiliary + control;
  const steps = [];
  for (const host of hosts) {
    steps.push(`Make the control connection available between the local Network program and ${host}'s Network program.`);
    for (const p of pairs.filter(x => x.host === host)) {
      steps.push(`Establish the primary connection for ${p.local} and ${p.remote} at ${host}.`);
      if (p.auxiliary) steps.push(`After that primary exists, establish ${p.auxiliary} auxiliary connection${p.auxiliary === 1 ? '' : 's'} for the same user pair.`);
    }
  }
  return {pairs, hosts, primary, auxiliary, control, connections, directionalLinks: 2 * connections, steps};
}
export function worksheet(p) {
  return ['Connection Map — RFC 11 educational interpretation', `Control: ${p.control}; primary: ${p.primary}; auxiliary: ${p.auxiliary}`, `Total connections: ${p.connections}; directional links: ${p.directionalLinks}`, '', ...p.steps.map((s,i) => `${i+1}. ${s}`), '', 'One local host. Exact labels. No link assignment or wire protocol.', 'RFC 11 status UNKNOWN; obsoleted by RFC 33. https://www.rfc-editor.org/rfc/rfc11.txt'].join('\n');
}
