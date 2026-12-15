<script setup lang="ts">
import { formatNewsDateNumeric } from '#shared/utils/formatDate'
import type { NewsItem } from '#shared/types/api'

defineProps<{
  items: NewsItem[]
  heading: string
  pending?: boolean
  error?: boolean
}>()

const headingId = useId()
const { articlePath } = useNewsArticlePath()
</script>

<template>
  <section :class="$style.rubric" :aria-labelledby="headingId" :aria-busy="pending">
    <div :class="$style.panel">
      <h2 :id="headingId" :class="$style.heading">{{ heading }}</h2>

      <ul v-if="pending" :class="$style.list" aria-hidden="true">
        <li v-for="index in 3" :key="index" :class="$style.item">
          <UiSkeleton width="56px" height="56px" radius="50%" />
          <span :class="$style.copy">
            <UiSkeleton width="100%" height="16px" />
            <UiSkeleton width="40%" height="12px" />
          </span>
        </li>
      </ul>

      <p v-else-if="error" :class="$style.status" role="alert">Не удалось загрузить рубрику.</p>
      <p v-else-if="!items.length" :class="$style.status">В рубрике пока нет материалов.</p>

      <ul v-else :class="$style.list" role="list">
        <li v-for="item in items" :key="item.id">
          <NuxtLink :to="articlePath(item.slug)" :class="$style.link">
            <img
              v-if="item.image"
              :src="item.image.url"
              alt=""
              :class="$style.thumb"
              width="56"
              height="56"
              decoding="async"
              loading="lazy"
            />
            <span v-else :class="$style.thumbPlaceholder" aria-hidden="true" />
            <span :class="$style.copy">
              <span :class="$style.title">{{ item.title }}</span>
              <time :class="$style.date" :datetime="item.publishedAt">
                {{ formatNewsDateNumeric(item.publishedAt) }}
              </time>
            </span>
          </NuxtLink>
        </li>
      </ul>
    </div>
  </section>
</template>

<style module lang="scss">
.rubric {
  min-width: 0;
  max-width: 100%;
}

.panel {
  padding: var(--fs-space-2);
  background: var(--fs-color-surface);
  border: 1px solid var(--fs-color-border);
  border-radius: var(--site-radius-md);
}

.heading {
  margin: 0 0 var(--fs-space-2);
  padding-bottom: var(--fs-space-2);
  border-bottom: 2px solid var(--site-color-primary);
  font-family: var(--fs-font-display);
  font-size: var(--fs-text-lg);
  font-weight: var(--fs-weight-bold);
  line-height: var(--fs-leading-tight);
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--site-color-primary);
}

.status {
  margin: 0;
  font-size: var(--fs-text-sm);
  color: var(--fs-color-text-muted);
}

.list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.item,
.link {
  display: grid;
  grid-template-columns: 56px minmax(0, 1fr);
  gap: var(--fs-space-2);
  align-items: center;
  padding-block: var(--fs-space-1);
}

.link {
  color: inherit;
  border-bottom: 1px solid var(--fs-color-border);

  &:hover .title {
    color: var(--site-color-primary);
  }

  &:focus-visible {
    outline-offset: 2px;
  }
}

.list > li:last-child .link {
  border-bottom: none;
}

.thumb,
.thumbPlaceholder {
  width: 56px;
  height: 56px;
  border-radius: 50%;
}

.thumb {
  display: block;
  object-fit: cover;
  background: var(--fs-color-surface-alt);
}

.thumbPlaceholder {
  background: var(--fs-color-surface-alt);
}

.copy {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.title {
  font-size: var(--fs-text-sm);
  font-weight: var(--fs-weight-medium);
  line-height: var(--fs-leading-snug);
  overflow-wrap: anywhere;
  transition: color 0.15s ease;
}

.date {
  font-size: var(--fs-text-xs);
  font-weight: var(--fs-weight-medium);
  line-height: var(--fs-leading-snug);
  color: var(--fs-color-text-muted);
}

@media (prefers-reduced-motion: reduce) {
  .title {
    transition: none;
  }
}
</style>
