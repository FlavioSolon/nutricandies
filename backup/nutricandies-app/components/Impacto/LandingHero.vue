<template>
  <div :class="ui.wrapper" v-bind="attrs">
    <slot name="top" />

    <UContainer :class="ui.container">
      <div :class="ui.base">
        <div v-if="$slots.headline" :class="ui.headline">
          <slot name="headline" />
        </div>

        <h1 :class="ui.title">
          <slot name="title">
            {{ title }}
          </slot>
        </h1>

        <p v-if="description || $slots.description" :class="ui.description">
          <slot name="description">
            {{ description }}
          </slot>
        </p>

        <div class="mt-28 flex flex-col lg:flex-row justify-between items-center gap-6">
        <div v-if="features01" class="feature-item">
          <p class="text-5xl font-bold text-sec dark:text-white">{{ features01 }}</p>
          <p class="text-xl mt-2 text-gray-200 dark:text-gray-300">{{ featuresText01 }}</p>
        </div>
        <div v-if="features02" class="feature-item">
          <p class="text-5xl font-bold text-sec dark:text-white">{{ features02 }}</p>
          <p class="text-xl mt-2 text-gray-200 dark:text-gray-300">{{ featuresText02 }}</p>
        </div>
        <div v-if="features03" class="feature-item">
          <p class="text-5xl font-bold text-sec dark:text-white">{{ features03 }}</p>
          <p class="text-xl mt-2 text-gray-200 dark:text-gray-300">{{ featuresText03 }}</p>
        </div>
        <div v-if="features04" class="feature-item">
          <p class="text-5xl font-bold text-sec dark:text-white">{{ features04 }}</p>
          <p class="text-xl mt-2 text-gray-200 dark:text-gray-300">{{ featuresText04 }}</p>
        </div>
      </div>
      </div>

      <slot />
    </UContainer>

    <slot name="bottom" />
  </div>
</template>

<script setup lang="ts">
import type { PropType } from "vue";
import { twJoin } from "tailwind-merge";
import type { Button } from "#ui/types";
import { defineProps } from 'vue';

defineOptions({
  inheritAttrs: false,
});

const props = defineProps({
  title: {
    type: String,
    default: undefined,
  },
  description: {
    type: String,
    default: undefined,
  },
  featuresText01: {
    type: String,
    default: undefined,
  },
  features01: {
    type: String,
    default: undefined,
  },
  featuresText02: {
    type: String,
    default: undefined,
  },
  features02: {
    type: String,
    default: undefined,
  },
  featuresText03: {
    type: String,
    default: undefined,
  },
  features03: {
    type: String,
    default: undefined,
  },
  featuresText04: {
    type: String,
    default: undefined,
  },
  features04: {
    type: String,
    default: undefined,
  },
  links: {
    type: Array as PropType<(Button & { click?: Function })[]>,
    default: () => [],
  },
  orientation: {
    type: String as PropType<"vertical" | "horizontal">,
    default: "vertical",
  },
  class: {
    type: [String, Object, Array] as PropType<any>,
    default: undefined,
  },
  ui: {
    type: Object as PropType<Partial<typeof config.value>>,
    default: () => ({}),
  },
});

const config = computed(() => {
  const container: string = twJoin(
    "gap-16 sm:gap-y-24",
    props.orientation === "vertical" && "flex flex-col",
    props.orientation === "horizontal" && "grid lg:grid-cols-2 lg:items-center"
  );

  const base: string = props.orientation === "vertical" ? "text-center" : "";

  const links: string = twJoin(
    "mt-10 flex flex-wrap gap-x-6 gap-y-3",
    props.orientation === "vertical" && "justify-center"
  );

  return {
    wrapper: "py-24 sm:py-32 md:py-40 relative",
    container,
    base,
    headline: "mb-10",
    title:
      "text-5xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-7xl",
    description: "mt-6 text-lg tracking-tight text-gray-600 dark:text-gray-300",
    links,
  };
});

const { ui, attrs } = useUI(
  "landing.hero",
  toRef(props, "ui"),
  config,
  toRef(props, "class"),
  true
);
</script>
