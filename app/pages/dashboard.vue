<template>
  <div class="flex min-h-screen bg-gray-100">

    <!-- Sidebar -->
    <div
        v-if="aberto"
        class="w-64 bg-white shadow-lg flex flex-col justify-between transition-all duration-300"
    >
      <!-- Parte superior -->
      <div class="p-4 flex flex-col items-center gap-4">

        <!-- Foto do usuário -->
        <img
            v-if="session?.user?.image"
            :src="session.user.image + '?sz=200'"
            class="w-12 h-12 rounded-full border"
        />

        <!-- Nome -->
        <div >
          <p class="text-gray-400 text-sm text-center">
            Nome
          </p>
          <p v-if="aberto" class="font-semibold text-center leading-none">
            {{ session?.user?.name }}
          </p>
        </div>

        <div>
          <p class="text-center text-gray-400 text-sm">Email</p>
          <p v-if="aberto" class="font-semibold text-center">
            {{ session?.user?.email }}
          </p>
        </div>
      </div>

      <!-- Botão abrir/fechar -->
      <div class="p-4 flex flex-col items-center gap-4">

        <!-- SAIR (fica acima) -->
        <button
            v-if="aberto"
            @click="logout"
            class="w-20 h-10
           bg-red-600 hover:bg-red-700
           text-white text-xs font-semibold
           flex items-center justify-center
           rounded-md transition"
        >
          SAIR
        </button>

        <!-- SETA -->
        <button
            @click="aberto = false"
            class="bg-gray-200 hover:bg-gray-300 rounded-full p-2"
        >
          ⬅
        </button>

      </div>
    </div>

    <!-- Conteúdo principal -->
    <div class="flex-1 p-10">
      <h1 class="text-2xl font-bold">
        Bem-vindo, {{ session?.user?.name }}
      </h1>
    </div>

  </div>

  <button v-if="!aberto" @click="aberto = true" class="fixed bottom-5 left-6 bg-white shadow-lg rounded-full p-2 hover:bg-gray-200 transition">
    ➡
  </button>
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