<script setup lang="ts">
import { useSectionPageBreadcrumbs } from '~/composables/useBreadcrumbs'
import { getDistrictLogo } from '#shared/constants/districtLogos'
import type { District, ListResponse } from '#shared/types/api'

definePageMeta({
  middleware: 'section',
  section: 'okruga',
})

const { data, pending, error } = useApiFetch<ListResponse<District>>('/api/districts', {
  key: 'districts-list',
})
const districts = computed(() =>
  (data.value?.data ?? []).map((district) => ({
    ...district,
    logo: getDistrictLogo(district),
  })),
)

useHead({ title: 'Округа' })

const breadcrumbs = useSectionPageBreadcrumbs('okruga')
</script>

<template>
  <div :class="$style.page">
    <UiBreadcrumbs :items="breadcrumbs" />
    <h1 :class="$style.title">Округа</h1>

    <p v-if="pending" :class="$style.status" role="status">Загрузка…</p>
    <p v-else-if="error" :class="$style.status" role="alert">Не удалось загрузить список округов.</p>

    <ul v-else-if="districts.length" :class="$style.grid" role="list">
      <li v-for="district in districts" :key="district.slug" :class="$style.item">
        <NuxtLink :to="`/okruga/${district.slug}`" :class="$style.card">
          <div v-if="district.logo" :class="$style.media">
            <img
              :src="district.logo.src"
              :alt="district.logo.alt"
              :width="district.logo.width"
              :height="district.logo.height"
              :class="$style.logo"
              loading="lazy"
              decoding="async"
            />
          </div>
          <h2 :class="$style.name">{{ district.name }}</h2>
        </NuxtLink>
      </li>
    </ul>

    <p v-else :class="$style.status">Округов пока нет.</p>
  </div>
</template>

<style module lang="scss">
@use '~/assets/styles/tools/mixins' as mx;

.page {
  min-width: 0;
  padding-block: var(--fs-space-4);
}

.title {
  font-size: var(--fs-text-3xl);
  font-weight: var(--fs-weight-bold);
  margin-bottom: var(--fs-space-4);
}

.status {
  color: var(--fs-color-text-muted);
}

.grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--fs-space-2);

  @include mx.from-mobile {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @include mx.from-tablet {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: var(--fs-space-3);
  }

  @include mx.from-desktop {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

.item {
  min-width: 0;
}

.card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--fs-space-2);
  height: 100%;
  padding: var(--fs-space-2);
  border: 1px solid var(--fs-color-border);
  border-radius: var(--site-radius-md);
  color: inherit;
  text-align: center;
  background: var(--fs-color-bg);
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease,
    transform 0.2s ease;

  &:hover {
    border-color: var(--site-color-primary);
    box-shadow: 0 6px 18px rgb(0 0 0 / 8%);
    transform: translateY(-2px);
  }

  &:focus-visible {
    outline-offset: 2px;
  }
}

.media {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 64px;

  @include mx.from-tablet {
    height: 80px;
  }
}

.logo {
  display: block;
  width: auto;
  max-width: 100%;
  height: auto;
  max-height: 100%;
  object-fit: contain;
}

.name {
  font-size: var(--fs-text-base);
  font-weight: var(--fs-weight-semibold);
  line-height: var(--fs-leading-snug);
  color: var(--site-color-primary);
  overflow-wrap: anywhere;

  @include mx.from-tablet {
    font-size: var(--fs-text-lg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .card {
    transition: none;

    &:hover {
      transform: none;
    }
  }
}
</style>
