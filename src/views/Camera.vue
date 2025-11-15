<template>
  <div class="relative w-[440px] h-[956px] bg-bloom-bg rounded-page overflow-hidden">
    <StatusBar />
    
    <!-- 用户头像按钮 -->
    <button class="absolute left-[344px] top-[89px] w-[58px] h-[58px] border-none bg-transparent cursor-pointer p-0">
      <img :src="profileIcon" alt="" class="w-full h-full" />
      <div class="absolute right-0 bottom-0 w-3.5 h-3.5 bg-black border-2 border-bloom-bg rounded-full"></div>
    </button>
    
    <!-- Bloom 标题 -->
    <p class="absolute left-1/2 -translate-x-1/2 top-[79px] font-praise text-[80px] leading-[1.2] text-black text-center whitespace-pre-wrap">Bloom</p>
    
    <!-- 页面标题 -->
    <div class="absolute left-[23px] top-[191px] w-[111px] h-[22px] flex items-center gap-2">
      <div class="w-3.5 h-3.5 shrink-0 bg-center bg-contain" 
           :style="{ backgroundImage: `url('https://www.figma.com/api/mcp/asset/fae85af8-5c74-4df8-a032-3b4b4516df44')` }">
      </div>
      <p class="font-inria font-bold text-xl leading-[22px] text-black m-0">My Beans</p>
    </div>
    
    <!-- 咖啡豆卡片容器 -->
    <div class="absolute left-[23px] top-[233px] w-[417px] h-[338px] overflow-x-auto overflow-y-hidden scrollbar-hide">
      <div class="flex gap-5 h-full">
        <CoffeeCard
          title="Anthracite Coffee"
          subtitle="夏目漱石"
          :image="coffeeImages[0]"
          @click="handleCardClick('dou1')"
          class="cursor-pointer"
        />
        <CoffeeCard
          title="Captain George"
          subtitle="黑猫"
          :image="coffeeImages[1]"
          @click="handleCardClick('dou2')"
          class="cursor-pointer"
        />
        <CoffeeCard
          title="Xunmu Coffee"
          subtitle="红波旁"
          :image="coffeeImages[2]"
        />
        <CoffeeCard
          title="Capime Coffee"
          subtitle="Costa Rica"
          :image="coffeeImages[3]"
        />
        <CoffeeCard
          title="Koffee Mameya"
          subtitle="Rose Coffee Roasters"
          :image="coffeeImages[4]"
        />
        <CoffeeCard
          :isAddCard="true"
        />
      </div>
    </div>
    
    <!-- 分页指示器 -->
    <div class="absolute left-[115px] top-[578px] w-[222px] h-2 flex items-center gap-3.5">
      <div class="w-[38px] h-2 bg-black rounded-button transition-colors"></div>
      <div class="w-[38px] h-2 bg-bloom-gray rounded-button transition-colors"></div>
      <div class="w-[38px] h-2 bg-bloom-gray rounded-button transition-colors"></div>
      <div class="w-[38px] h-2 bg-bloom-gray rounded-button transition-colors"></div>
    </div>
    
    <!-- 拍照按钮 -->
    <button class="absolute left-[153px] top-[795px] w-[134px] h-[134px] border-none bg-transparent cursor-pointer p-0 active:opacity-80">
      <img :src="cameraBtnBg" alt="" class="absolute inset-0 w-full h-full z-[1]" />
      <img :src="cameraIcon" alt="" class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[75px] h-[75px] z-[2]" />
    </button>
    
    <!-- Brew Guides 标题 -->
    <div class="absolute left-[23px] top-[615px] flex items-center gap-2">
      <div class="w-3.5 h-3.5 shrink-0 bg-center bg-contain" 
           :style="{ backgroundImage: `url('https://www.figma.com/api/mcp/asset/c4b127c0-5723-4fea-889f-637b0afbb280')` }">
      </div>
      <p class="font-inria font-normal text-xl leading-[22px] text-black m-0">Brew Guides</p>
    </div>
    
    <HomeIndicator />
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import StatusBar from '@/components/StatusBar.vue'
import HomeIndicator from '@/components/HomeIndicator.vue'
import CoffeeCard from '@/components/CoffeeCard.vue'

const router = useRouter()

const profileIcon = 'https://www.figma.com/api/mcp/asset/7d0f854a-019f-43d9-a381-97f16a09d471'
const cameraIcon = 'https://www.figma.com/api/mcp/asset/9f01f44e-bc80-49b6-9f4b-356b88086b74'
const cameraBtnBg = 'https://www.figma.com/api/mcp/asset/fdd281da-fbbb-459c-bb4c-d2d66db06fa2'

const coffeeImages = [
  'https://www.figma.com/api/mcp/asset/beb9ceaa-71fd-411c-99ce-5c8bbecc80d0',
  'https://www.figma.com/api/mcp/asset/71a9b32b-94df-413e-afc3-d5b2ad4ee7a5',
  'https://www.figma.com/api/mcp/asset/8653bec1-6399-4d49-a5c0-9a47d1f68c22',
  'https://www.figma.com/api/mcp/asset/77f02376-c0da-47b5-9591-f347a8ca9a51',
  'https://www.figma.com/api/mcp/asset/0e1c8060-43a5-4a29-9c02-14af9b517b07'
]

const handleCardClick = (beanId) => {
  router.push(`/detail/${beanId}`)
}
</script>

<style scoped>
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}

.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
