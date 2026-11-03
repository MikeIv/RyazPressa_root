/**
 * Диск картинок контент-API (selstorage) — общий для новостей и баннеров.
 * В `/api/posts` URL уже абсолютный, в `/api/banners` поле `banner` — ключ на этом диске.
 */
export const MEDIA_DISK_ORIGIN = 'https://93508d32-eb35-4424-b8d3-8377d03ffff9.selstorage.ru'

/**
 * Абсолютный URL картинки: готовый `http(s)` отдаём как есть, ключ диска — склеиваем с origin.
 * Пустая строка на входе — пустая на выходе (вызывающий сам решает, что это ошибка).
 */
export function mediaDiskUrl(keyOrUrl: string): string {
  const value = keyOrUrl.trim()
  if (!value) return ''
  if (/^https?:\/\//i.test(value)) return value

  return `${MEDIA_DISK_ORIGIN}/${value.replace(/^\/+/, '')}`
}
