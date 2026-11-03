import type {
  ListResponse,
  Paper,
  PaperOrderRequest,
  PaperOrderResponse,
  Tariff,
} from '#shared/types/api'
import { formatIsoDateRu } from '#shared/utils/subscriptionStartDate'

interface BackendTariffItem {
  id: string | number
  name: string
  price: string | number
  created_at?: string | null
  updated_at?: string | null
  createdAt?: string | null
  updatedAt?: string | null
}

interface BackendPaperItem {
  id: string | number
  title: string
}

function normalizeTariff(raw: BackendTariffItem): Tariff {
  const tariff: Tariff = {
    id: String(raw.id),
    name: raw.name,
    price: String(raw.price),
  }

  const createdAt = raw.createdAt ?? raw.created_at
  const updatedAt = raw.updatedAt ?? raw.updated_at

  if (createdAt) tariff.createdAt = createdAt
  if (updatedAt) tariff.updatedAt = updatedAt

  return tariff
}

function normalizePaper(raw: BackendPaperItem): Paper {
  return {
    id: String(raw.id),
    title: raw.title,
  }
}

function assertListBody(raw: unknown): { data?: unknown[] } {
  if (!raw || typeof raw !== 'object') {
    throw new Error('Invalid API response')
  }

  return raw as { data?: unknown[] }
}

/** Список тарифов: Laravel `{ data }` → `ListResponse<Tariff>`. */
export function normalizeTariffsListResponse(raw: unknown): ListResponse<Tariff> {
  const body = assertListBody(raw)
  const data = Array.isArray(body.data)
    ? body.data
        .filter((item): item is BackendTariffItem => Boolean(item && typeof item === 'object'))
        .map((item) => normalizeTariff(item))
    : []

  return { data }
}

/** Список изданий: `{ data }` → `ListResponse<Paper>`. */
export function normalizePapersListResponse(raw: unknown): ListResponse<Paper> {
  const body = assertListBody(raw)
  const data = Array.isArray(body.data)
    ? body.data
        .filter((item): item is BackendPaperItem => Boolean(item && typeof item === 'object'))
        .map((item) => normalizePaper(item))
    : []

  return { data }
}

/** Id тарифа и изданий в форме — строки; в `order.order` уходят целыми числами. */
function toOrderId(value: string): number {
  const trimmed = value.trim()
  if (!/^\d+$/.test(trimmed)) {
    throw new Error('Invalid order id')
  }

  return Number(trimmed)
}

export function buildPaperOrderRequest(params: {
  email: string
  tariffId: string
  startDateIso: string
  paperIds: string[]
}): PaperOrderRequest {
  return {
    email: params.email.trim(),
    type: toOrderId(params.tariffId),
    dt: formatIsoDateRu(params.startDateIso),
    paper: params.paperIds.map((paperId) => toOrderId(paperId)),
  }
}

/** Ответ оформления подписки (`POST /api/order`): `formUrl` — ссылка на оплату. */
export function normalizePaperOrderResponse(raw: unknown): PaperOrderResponse {
  if (!raw || typeof raw !== 'object') {
    throw new Error('Invalid API response')
  }

  const body = raw as Record<string, unknown>
  const orderId = body.orderId ?? body.order_id
  const formUrl = body.formUrl ?? body.form_url
  const error = body.error

  return {
    success: Boolean(body.success),
    orderId: orderId == null ? '' : String(orderId),
    error: typeof error === 'string' && error.trim() ? error : undefined,
    formUrl: typeof formUrl === 'string' && formUrl.trim() ? formUrl : undefined,
  }
}
