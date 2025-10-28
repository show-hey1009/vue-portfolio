<template>
  <button
    :class="[
      'inline-flex items-center gap-2 rounded-2xl px-5 py-3 font-semibold transition focus:outline-none focus:ring-2 focus:ring-indigo-400',
      variantClass,
      sizeClass,
      { 'opacity-60 pointer-events-none': loading || disabled }
    ]"
    :disabled="disabled || loading"
  >
    <span v-if="loading" class="i-loading h-4 w-4 animate-spin border-2 border-current border-t-transparent rounded-full"></span>
    <slot />
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  loading: false,
  disabled: false
})

const variantClass = computed(() => ({
  primary: 'bg-accent text-white hover:bg-accent-hover',
  secondary: 'bg-white text-slate-900 border border-slate-200 hover:shadow-soft',
  ghost: 'bg-transparent text-slate-900 hover:bg-slate-50'
}[props.variant]))

const sizeClass = computed(() => ({
  sm: 'text-sm px-3 py-2',
  md: 'text-base px-5 py-3',
  lg: 'text-lg px-6 py-4'
}[props.size]))
</script>
