<template>
  <div class="min-h-screen flex flex-col items-center justify-center bg-gray-100 gap-8">

    <!-- Status da API -->
    <div class="bg-white p-4 rounded-xl shadow w-96 text-center">
      <h2 class="text-lg font-semibold mb-2">Status da API</h2>
      <p class="text-blue-500 font-bold">{{ apiStatus }}</p>
    </div>

    <!-- Formulário de Registro -->
    <div class="bg-white p-8 rounded-2xl shadow-lg w-96">
      <form @submit.prevent="registrar">
        <button
            type="button"
            @click="loginComGoogle"
            class="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition"
        >
          Entrar com Google
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import { useAuth } from '#imports'


// Status da API
const apiStatus = ref('Carregando...')
const { signIn } = useAuth()

const loginComGoogle = async () => {
  await signIn('google', {callbackUrl: '/dashboard'})
}

// Chamada automática da API ao carregar a página usando Axios
onMounted(async () => {
  try {
    const response = await axios.get('/api/status')
    apiStatus.value = response.data
  } catch (err) {
    apiStatus.value = 'Erro ao conectar API'
    console.error(err)
  }
})
</script>