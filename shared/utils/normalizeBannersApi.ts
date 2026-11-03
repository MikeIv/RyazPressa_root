import type { Banner, ListResponse } from '#shared/types/api'
import { mediaDiskUrl } from '#shared/utils/mediaDiskUrl'

interface BackendBannerItem {
  id?: string | number | null
  banner?: string | null
  url?: string | null
  alt?: string | null
  target?: string | null
}

/** Ссылка баннера: абсолютный http(s) или путь сайта. `javascript:` и протокол-relative отбрасываем. */
function isSafeBannerLink(value: string): boolean {
  if (value.startsWith('/') && !value.startsWith('//')) return true

  return /^https?:\/\//i.test(value)
}

function normalizeBanner(raw: BackendBannerItem): Banner | null {
  const imageUrl = mediaDiskUrl(raw.banner ?? '') || null
  const link = raw.url?.trim() ?? ''
  if (raw.id == null || raw.id === '' || !imageUrl || !isSafeBannerLink(link)) return null

  const banner: Banner = {
    id: String(raw.id),
    link,
    image: {
      url: imageUrl,
      alt: raw.alt?.trim() || '',
    },
  }

  if (raw.target === '_blank') banner.target = '_blank'

  return banner
}

/** `GET /api/banners` → `{ data: Banner[] }`. Пустой список — валидный ответ, не ошибка. */
export function normalizeBannersListResponse(raw: unknown): ListResponse<Banner> {
  if (!raw || typeof raw !== 'object') {
    throw new Error('Invalid banners API response')
  }

  const body = raw as {
    data?: BackendBannerItem[]
    statusCode?: number
    message?: string
  }

  if (body.statusCode != null && body.message && !Array.isArray(body.data)) {
    throw new Error(body.message)
  }

  const data = Array.isArray(body.data)
    ? body.data.map((item) => normalizeBanner(item)).filter((item): item is Banner => item != null)
    : []

  return { data }
}
