<template>
  <div class="min-h-screen bg-gradient-to-r from-blue-900 to-blue-800 flex relative">

    <!-- SIDEBAR -->
    <aside
        :class="[
        'bg-blue-900 text-white flex flex-col justify-between transition-all duration-300 overflow-hidden relative',
        aberto ? 'w-64' : 'w-0'
      ]"
    >
      <!-- Parte superior -->
      <div>
        <div class="flex flex-col items-center py-6 border-b border-blue-700">
          <img
              v-if="session?.user?.image"
              :src="session.user.image + '?sz=200'"
              class="w-24 h-24 rounded-full"
          />
          <h2 class="mt-4 text-lg font-semibold text-gray-300">
            {{ session?.user?.name }}
          </h2>
        </div>

        <nav class="mt-6 space-y-2 px-4">
          <button class="w-full px-4 py-2 rounded bg-blue-700">🏠 Home</button>
          <button class="w-full px-4 py-2 rounded hover:bg-blue-700 transition">💼 SRM</button>
          <button class="w-full px-4 py-2 rounded hover:bg-blue-700 transition">✏️ Design</button>
          <button class="w-full px-4 py-2 rounded hover:bg-blue-700 transition">🛒 Compras BR</button>
        </nav>
      </div>

      <div class="p-4 border-t border-blue-700">
        <p class="text-sm mb-4 break-words text-center text-gray-300">
          {{ session?.user?.email }}
        </p>

        <button @click="logout" class="w-full bg-red-500 hover:bg-red-600 py-2 rounded transition mb-6">
          ⏻ Sair
        </button>
      </div>
    </aside>

    <!-- BOTÃO TOGGLE (FORA da sidebar) -->
    <button
        @click="aberto = !aberto"
        :class="[ 'absolute top-6 z-50 transition-all duration-300', aberto ? 'left-64' : 'left-0']"
        class="w-8 h-10
             flex items-center justify-center
             bg-white text-blue-900
             rounded-r-full
             shadow-lg
             hover:bg-gray-200"
    >
      <span class="text-lg font-bold">
        {{ aberto ? '‹' : '›' }}
      </span>
    </button>

    <!-- CONTEÚDO -->
    <main class="flex-1 bg-gray-100 p-8 transition-all duration-300">
      <div class="bg-white rounded-lg shadow p-6">
        <h1 class="text-xl font-semibold mb-4">
          Você está em: HOME
        </h1>

        <div class="flex items-center justify-center h-[500px]">
          <h2 class="text-4xl font-bold text-gray-700">
            Home Page
          </h2>
        </div>
      </div>
    </main>

  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useAuth } from '#imports'
import { useRouter } from 'vue-router'

const { status, data: session, signOut } = useAuth()
const logout = async () => {
  await signOut({ callbackUrl: '/' })
}
const router = useRouter()
const aberto = ref(true)

// Protege a página
onMounted(() => {
  if (status.value === 'unauthenticated') {
    router.push('/')
  }
})
</script>