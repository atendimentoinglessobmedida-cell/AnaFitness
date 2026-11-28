export function exerciseRest(name: string, savedInterval?: string) {
  if (savedInterval?.trim()) return savedInterval;
  if (/leg press|hip thrust|agachamento/i.test(name)) return '90–120 s';
  if (/abdominal|prancha/i.test(name)) return '45–60 s';
  return '60–90 s';
}
