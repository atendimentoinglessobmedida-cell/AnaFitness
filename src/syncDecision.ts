export function syncAction(expected: string | null, dirty: boolean, remote: string | null) {
  if (remote === null) return 'create';
  if (remote === expected) return dirty ? 'push' : 'keep';
  return dirty ? 'conflict' : 'pull';
}
