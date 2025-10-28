<template>
  <section class="container mx-auto px-4 py-16">
    <router-link to="/works" class="text-indigo-600 hover:underline">← 一覧へ</router-link>
    <h1 class="text-3xl font-bold mt-4">{{ work?.title }}</h1>
    <img :src="work?.cover" :alt="work?.title" class="w-full aspect-[16/10] object-cover rounded-xl my-6" />
    <p class="text-slate-700">{{ work?.summary }}</p>
    <div class="flex flex-wrap gap-2 my-4">
      <span v-for="tag in work?.tags" :key="tag" class="px-2.5 py-1 rounded-full text-xs bg-slate-100 text-slate-700">{{ tag }}</span>
    </div>
    <div class="flex gap-3 mt-6">
      <a v-if="work?.links?.github" :href="work?.links?.github" class="inline-flex items-center gap-2 rounded-2xl px-4 py-2 border border-slate-200">GitHub</a>
      <a v-if="work?.links?.demo" :href="work?.links?.demo" class="inline-flex items-center gap-2 rounded-2xl px-4 py-2 border border-slate-200">Live Demo</a>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { works } from '../data/works'

const route = useRoute()
const work = computed(() => works.find(w => w.slug === route.params.slug))
</script>
