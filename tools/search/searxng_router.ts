// Router de búsqueda redundante usando instancias públicas de SearXNG
const INSTANCIAS = [
  "https://searx.be",
  "https://search.bus-hit.me",
  "https://searx.tiekoetter.com",
  "https://paulgo.io",
  "https://opnxng.com"
];

export async function buscarWeb(query: string, limite: number = 5) {
  const queryEncoded = encodeURIComponent(query);
  
  for (const instancia of INSTANCIAS) {
    try {
      const url = `${instancia}/search?q=${queryEncoded}&format=json`;
      const res = await fetch(url, {
        headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)" },
        signal: AbortSignal.timeout(5000)
      });
      
      if (!res.ok) continue;
      
      const data = await res.json();
      if (data.results && data.results.length > 0) {
        return data.results.slice(0, limite).map((r: any) => ({
          title: r.title,
          url: r.url,
          snippet: r.content
        }));
      }
    } catch (e) {
      console.warn(`Instancia ${instancia} falló.`);
    }
  }
  
  return { error: "Todas las instancias de búsqueda fallaron. Reintenta en un minuto." };
        }
