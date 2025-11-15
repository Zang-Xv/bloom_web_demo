<template>
  <div class="relative w-[440px] h-[956px] bg-white rounded-page overflow-hidden">
    <div class="absolute left-[-151px] top-[-11px] w-[698px] h-[977px]">
      <img :src="bgImage" alt="" class="absolute inset-0 w-full h-full max-w-none object-cover object-center pointer-events-none" />
    </div>
    <StatusBar />
    <h1 class="absolute left-1/2 top-[371px] -translate-x-1/2 w-64 h-20 font-praise text-[80px] font-normal leading-[1.2] text-black text-center whitespace-pre-wrap m-0">
      Bloom
    </h1>
    <HomeIndicator />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import StatusBar from '@/components/StatusBar.vue'
import HomeIndicator from '@/components/HomeIndicator.vue'

const router = useRouter()
const bgImage = 'https://www.figma.com/api/mcp/asset/1b4ff267-2775-48a8-a632-d3d3a15444a3'

onMounted(() => {
  // 3秒后自动跳转到登录页
  setTimeout(() => {
    router.push('/login')
  }, 3000)
})
</script>
