<template>
  <section class="container mx-auto px-4 py-16 max-w-xl">
    <h1 class="text-3xl font-bold">Contact</h1>
    <form class="mt-6 space-y-4" @submit.prevent="submit">
      <div>
        <label class="block text-sm mb-1">名前</label>
        <input v-model="name" required class="w-full px-4 py-2 rounded-2xl border border-slate-200" />
      </div>
      <div>
        <label class="block text-sm mb-1">メール</label>
        <input v-model="email" type="email" required class="w-full px-4 py-2 rounded-2xl border border-slate-200" />
      </div>
      <div>
        <label class="block text-sm mb-1">本文</label>
        <textarea v-model="body" required rows="5" class="w-full px-4 py-2 rounded-2xl border border-slate-200"></textarea>
      </div>
      <button type="submit" :disabled="sending" class="inline-flex items-center gap-2 rounded-2xl px-5 py-3 font-semibold bg-accent text-white hover:bg-accent-hover">送信</button>
      <p v-if="sending">送信中…</p>
      <p v-if="sent" class="text-green-600">送信しました。</p>
      <p v-if="errorMsg" class="text-red-600">エラー: {{ errorMsg }}</p>
    </form>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const name = ref('')
const email = ref('')
const body = ref('')
const sent = ref(false)
const sending = ref(false)
const errorMsg = ref('')

async function submit() {
  errorMsg.value = ''
  sending.value = true
  try {
    const fd = new FormData()
    fd.append('name', name.value)
    fd.append('email', email.value)
    fd.append('body', body.value)

    const res = await fetch('/contact.php', { method: 'POST', body: fd })
    const text = await res.text()

    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    if (text.trim() !== 'OK') throw new Error(text)

    sent.value = true
    name.value = email.value = body.value = ''
  } catch (e:any) {
    errorMsg.value = e.message ?? '送信に失敗しました'
  } finally {
    sending.value = false
  }
}
</script>
