import type { Banner, ListResponse } from '#shared/types/api'

/**
 * Диск картинок. В `/api/posts` URL уже абсолютный, в `/api/banners` поле `banner` —
 * ключ на том же selstorage (`2026/10/….jpg`).
 */
const MEDIA_DISK_ORIGIN = 'https://93508d32-eb35-4424-b8d3-8377d03ffff9.selstorage.ru'

interface BackendBannerItem {
  id?: string | number | null
  banner?: string | null
  url?: string | null
  alt?: string | null
  target?: string | null
}

function resolveBannerImageUrl(banner: string): string | null {
  const value = banner.trim()
  if (!value) return null
  if (/^https?:\/\//i.test(value)) return value

  return `${MEDIA_DISK_ORIGIN}/${value.replace(/^\/+/, '')}`
}

/** Ссылка баннера: абсолютный http(s) или путь сайта. `javascript:` и протокол-relative отбрасываем. */
function isSafeBannerLink(value: string): boolean {
  if (value.startsWith('/') && !value.startsWith('//')) return true

  return /^https?:\/\//i.test(value)
}

function normalizeBanner(raw: BackendBannerItem): Banner | null {
  const imageUrl = raw.banner ? resolveBannerImageUrl(raw.banner) : null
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
