import { apiClient } from '@/api/client'

/**
 * Namensvorschlaege aus der Produktliste. Liefert bei Fehlern eine leere Liste,
 * denn ohne Vorschlaege laesst sich trotzdem alles eintippen.
 */
export async function vorschlaegeLaden(suchtext: string): Promise<string[]> {
  try {
    const response = await apiClient.get<string[]>('/api/einkaufsliste/vorschlaege', {
      params: { q: suchtext },
    })
    return response.data
  } catch {
    return []
  }
}
