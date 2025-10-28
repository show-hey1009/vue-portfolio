<template>
  <footer class="border-t border-slate-100 mt-16">
    <div class="container mx-auto px-4 py-10 text-sm text-slate-600 flex flex-col md:flex-row items-center justify-between gap-4">
      <p>© {{ new Date().getFullYear() }} Shohei Ohno</p>
      <div class="flex items-center gap-4">
        <a href="https://github.com/show-hey1009/vue-portfolio" class="hover:underline" target="_blank">GitHub</a>
        <a href="#" class="hover:underline">X</a>
        <a href="#" class="hover:underline">LinkedIn</a>
      </div>
    </div>
  </footer>
</template>