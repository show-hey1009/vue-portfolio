<template>
  <section class="container mx-auto px-4 py-16">
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <h1 class="text-3xl font-bold">Works</h1>
      <input v-model="q" type="search" placeholder="検索" class="px-4 py-2 rounded-2xl border border-slate-200" />
    </div>
    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
      <Card
        v-for="w in filtered"
        :key="w.slug"
        :title="w.title"
        :summary="w.summary"
        :tags="w.tags"
        :cover="w.cover"
        :to="`/works/${w.slug}`"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { works } from '../data/works'
import Card from '../components/ui/Card.vue'

const q = ref('')
const filtered = computed(() => works.filter(w => w.title.toLowerCase().includes(q.value.toLowerCase())))
</script>
