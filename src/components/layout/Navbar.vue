<template>
  <header class="sticky top-0 z-50 backdrop-blur bg-white/70 border-b border-slate-100">
    <nav class="container mx-auto px-4 h-16 flex items-center justify-between">
      <RouterLink to="/" class="font-extrabold tracking-tight">Portfolio</RouterLink>
      <ul class="hidden md:flex items-center gap-6">
        <li><RouterLink to="/works" class="hover:underline">Works</RouterLink></li>
        <li><RouterLink to="/about" class="hover:underline">About</RouterLink></li>
        <li><RouterLink to="/contact" class="hover:underline">Contact</RouterLink></li>
        <li>
          <a href="https://github.com/show-hey1009/vue-portfolio" class="inline-flex items-center gap-2 rounded-2xl px-4 py-2 border border-slate-200 hover:shadow-soft" target="_blank">GitHub</a>
        </li>
      </ul>
      <button class="md:hidden" @click="menu = !menu" aria-label="メニュー">
        <span class="i-menu">☰</span>
      </button>
    </nav>
    <div v-if="menu" class="md:hidden border-t border-slate-100">
      <ul class="px-4 py-3 space-y-2">
        <li><RouterLink to="/works">Works</RouterLink></li>
        <li><RouterLink to="/about">About</RouterLink></li>
        <li><RouterLink to="/contact">Contact</RouterLink></li>
      </ul>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
const menu = ref(false)
</script>
