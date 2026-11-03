import type { District } from '#shared/types/api'

/**
 * Логотип округа — шапка районной газеты из `public/districts/{slug}.svg`.
 *
 * Источник макетов — `Ryazpressa_nuxt/public/sites/{site}/logo.svg`; соответствие
 * «округ → издание» определено по подписям на макетах («…газета Кадомского района…»).
 * У городского округа Рязань районной газеты нет — записи в таблице нет.
 */
interface DistrictPaper {
  /** Slug округа; по нему же называется файл в `public/districts`. */
  slug: string
  /** Фрагмент названия округа — запасное сопоставление, если на API другой slug. */
  nameIncludes: string
  /** Название издания на макете (для `alt`). */
  paper: string
  /** Натуральные размеры шапки — резервируют место до загрузки (CLS). */
  width: number
  height: number
}

export interface DistrictLogo {
  /** Путь к SVG-шапке в `public/districts`. */
  src: string
  /** Alt с названием издания с макета. */
  alt: string
  /** Натуральные размеры — для резервирования места изображением. */
  width: number
  height: number
}

const DISTRICT_PAPERS: readonly DistrictPaper[] = [
  {
    slug: 'aleksandro-nevskij-rajon',
    nameIncludes: 'александро-невск',
    paper: 'Александро-Невские вести',
    width: 339,
    height: 120,
  },
  {
    slug: 'ermishinskij-rajon',
    nameIncludes: 'ермишинск',
    paper: 'Ермишинский вестник',
    width: 434,
    height: 120,
  },
  {
    slug: 'zaharovskij-rajon',
    nameIncludes: 'захаровск',
    paper: 'Захаровский вестник',
    width: 406,
    height: 120,
  },
  {
    slug: 'kadomskij-rajon',
    nameIncludes: 'кадомск',
    paper: 'Родные истоки',
    width: 253,
    height: 120,
  },
  {
    slug: 'kasimov-i-kasimovskij-rajon',
    nameIncludes: 'касимов',
    paper: 'Мещерские вести',
    width: 229,
    height: 120,
  },
  {
    slug: 'klepikovskij-rajon',
    nameIncludes: 'клепиковск',
    paper: 'Новая Мещера',
    width: 349,
    height: 120,
  },
  {
    slug: 'korablinskij-rajon',
    nameIncludes: 'кораблинск',
    paper: 'Кораблинские вести',
    width: 305,
    height: 120,
  },
  {
    slug: 'miloslavskij-rajon',
    nameIncludes: 'милославск',
    paper: 'Моё Милославское',
    width: 640,
    height: 101,
  },
  {
    slug: 'mihajlovskij-rajon',
    nameIncludes: 'михайловск',
    paper: 'Михайловские вести',
    width: 416,
    height: 120,
  },
  {
    slug: 'pitelinskij-rajon',
    nameIncludes: 'пителинск',
    paper: 'Сельская жизнь',
    width: 410,
    height: 120,
  },
  {
    slug: 'pronskij-rajon',
    nameIncludes: 'пронск',
    paper: 'Пронская газета',
    width: 419,
    height: 120,
  },
  {
    slug: 'putyatinskij-rajon',
    nameIncludes: 'путятинск',
    paper: 'День за днём',
    width: 365,
    height: 120,
  },
  {
    slug: 'rybnovskij-rajon',
    nameIncludes: 'рыбновск',
    paper: 'Приокская новь',
    width: 415,
    height: 120,
  },
  {
    slug: 'ryazhskij-rajon',
    nameIncludes: 'ряжск',
    paper: 'Ряжские вести',
    width: 410,
    height: 120,
  },
  {
    slug: 'ryazanskij-rajon',
    nameIncludes: 'рязанск',
    paper: 'Рязанские зори',
    width: 343,
    height: 120,
  },
  {
    slug: 'sapozhkovskij-rajon',
    nameIncludes: 'сапожковск',
    paper: 'Сапожковские вести',
    width: 489,
    height: 120,
  },
  {
    slug: 'saraevskij-rajon',
    nameIncludes: 'сараевск',
    paper: 'Сараевские зори',
    width: 347,
    height: 120,
  },
  {
    slug: 'sasovo-i-sasovskij-rajon',
    nameIncludes: 'сасов',
    paper: 'Сасовская неделя',
    width: 405,
    height: 120,
  },
  {
    slug: 'skopin-i-skopinskij-rajon',
    nameIncludes: 'скопин',
    paper: 'Скопинский вестник',
    width: 386,
    height: 120,
  },
  {
    slug: 'spasskij-rajon',
    nameIncludes: 'спасск',
    paper: 'Спасские вести',
    width: 340,
    height: 120,
  },
  {
    slug: 'starozhilovskij-rajon',
    nameIncludes: 'старожиловск',
    paper: 'Старожиловские просторы',
    width: 404,
    height: 120,
  },
  {
    slug: 'uholovskij-rajon',
    nameIncludes: 'ухоловск',
    paper: 'Колос',
    width: 520,
    height: 120,
  },
  {
    slug: 'chuchkovskij-rajon',
    nameIncludes: 'чучковск',
    paper: 'Новая Искра',
    width: 256,
    height: 120,
  },
  {
    slug: 'shaczkij-rajon',
    nameIncludes: 'шацк',
    paper: 'На земле Шацкой',
    width: 316,
    height: 120,
  },
  {
    slug: 'shilovskij-rajon',
    nameIncludes: 'шиловск',
    paper: 'Шиловский вестник',
    width: 451,
    height: 120,
  },
]

/** Индекс по slug — точное сопоставление без перебора таблицы. */
const DISTRICT_PAPERS_BY_SLUG = new Map<string, DistrictPaper>(
  DISTRICT_PAPERS.map((paper) => [paper.slug, paper] as const),
)

function normalizeDistrictName(value: string): string {
  return value.trim().toLowerCase().replace(/ё/g, 'е').replace(/\s+/g, ' ')
}

/**
 * Логотип округа: точное совпадение по slug, иначе по фрагменту названия.
 * Нет логотипа (Рязань или неизвестный округ) — `undefined`.
 */
export function getDistrictLogo(
  district: Pick<District, 'slug' | 'name'>,
): DistrictLogo | undefined {
  const entry =
    DISTRICT_PAPERS_BY_SLUG.get(district.slug) ??
    DISTRICT_PAPERS.find((paper) =>
      normalizeDistrictName(district.name).includes(paper.nameIncludes),
    )

  if (!entry) return undefined

  return {
    src: `/districts/${entry.slug}.svg`,
    alt: `Газета «${entry.paper}»`,
    width: entry.width,
    height: entry.height,
  }
}
