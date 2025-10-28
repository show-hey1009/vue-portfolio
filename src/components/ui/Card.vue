<template>
  <article class="rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition">
    <img :src="cover" :alt="title" class="w-full aspect-[16/10] object-cover rounded-xl mb-4" />
    <h3 class="text-lg font-semibold tracking-tight">{{ title }}</h3>
    <p class="text-slate-600 line-clamp-2 my-2">{{ summary }}</p>
    <div class="flex flex-wrap gap-2 my-3">
      <span v-for="tag in tags" :key="tag" class="px-2.5 py-1 rounded-full text-xs bg-slate-100 text-slate-700">{{ tag }}</span>
    </div>
    <RouterLink :to="to" class="text-indigo-600 hover:underline">→ 詳細</RouterLink>
  </article>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'

interface Props {
  title: string
  summary: string
  tags: string[]
  cover: string
  to: string
}

defineProps<Props>()
</script>
