<template>
  <section class="container mx-auto px-4 py-16">
    <div class="grid md:grid-cols-2 gap-10 items-center">
      <img :src="avatar"
       alt="Avatar"
       class="w-40 h-40 rounded-full border border-slate-200" />
      <div>
        <h1 class="text-4xl md:text-5xl font-bold tracking-tight">Hi, I’m Your Name.</h1>
        <p class="text-slate-600 mt-4">Frontend Developer crafting clear, fast, accessible web apps.</p>
        <div class="mt-6 flex gap-3">
          <RouterLink to="/works" class="inline-flex items-center gap-2 rounded-2xl px-5 py-3 font-semibold bg-accent text-white hover:bg-accent-hover">Worksを見る</RouterLink>
          <a href="#" class="inline-flex items-center gap-2 rounded-2xl px-5 py-3 font-semibold border border-slate-200">GitHub</a>
        </div>
      </div>
    </div>
  </section>
  <section class="container mx-auto px-4 py-16">
    <h2 class="text-2xl font-bold">Featured Works</h2>
    <div class="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <Card
        v-for="w in featured"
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
import { works } from '../data/works'
import Card from '../components/ui/Card.vue'
import avatar from '../assets/avatar.svg'
const featured = works.slice(0, 3)
</script>
