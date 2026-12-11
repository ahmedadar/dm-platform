// Bilgi tabanı .md dosyalarını tek merkezden yükler (yalnızca burada glob kullanılır).
const modules = import.meta.glob('../../../dm-platform-bilgi-tabani/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const byFileName: Record<string, string> = {};
for (const [path, content] of Object.entries(modules)) {
  const name = path.split('/').pop();
  if (name) byFileName[name] = content;
}

export function getRawArticle(fileName: string): string | undefined {
  return byFileName[fileName];
}

export function listRawArticleNames(): string[] {
  return Object.keys(byFileName).sort();
}
