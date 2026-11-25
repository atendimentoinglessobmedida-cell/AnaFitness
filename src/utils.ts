export const esc = (s: unknown) =>
  String(s ?? '').replace(
    /[&<>"']/g,
    (c: string) =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' } as Record<string,string>)[c]
  );
export const date = () => new Date().toISOString().slice(0, 10);
