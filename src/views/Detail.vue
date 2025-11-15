<template>
  <div class="relative w-[440px] h-[956px] bg-bloom-bg rounded-page overflow-hidden">
    <StatusBar />
    
    <!-- 背景装饰 -->
    <div class="absolute left-[-151px] top-[-11px] w-[697.929px] h-[977.1px]">
      <img :src="backgroundShape" alt="" class="w-full h-full" />
    </div>
    
    <!-- Bloom 标题 -->
    <p class="absolute left-1/2 -translate-x-1/2 top-[62px] font-praise text-[80px] leading-[1.2] text-black text-center whitespace-pre-wrap">Bloom</p>
    
    <!-- 咖啡豆图片 -->
    <div v-if="beanData.image" class="absolute left-[7px] top-[229px]">
      <img :src="beanData.image" :alt="beanData.title" class="w-[179px] h-[179px] object-cover" />
    </div>
    
    <!-- 咖啡豆信息卡片 -->
    <div class="absolute left-[195px] top-[218px] w-[198px] h-[183px]">
      <p class="absolute top-0 left-0 right-[1.52%] font-inria font-bold text-2xl leading-[22px] text-black text-center">{{ beanData.title }}</p>
      <p class="absolute top-[33px] left-0 right-[1.52%] font-pingfang font-light text-xl leading-[22px] text-black text-center whitespace-pre-wrap">{{ beanData.subtitle }}</p>
      <div class="absolute top-[83px] left-0 right-[1.52%] font-pingfang font-thin text-sm leading-[24px] text-black text-center whitespace-pre-wrap">
        <p v-for="(origin, idx) in beanData.origins" :key="idx" class="mb-0">{{ origin }}</p>
      </div>
      <p class="absolute bottom-[6px] left-[1.52%] right-0 font-pingfang font-thin text-base leading-[24px] text-black text-center whitespace-pre-wrap">{{ beanData.roastDate }}</p>
      <div class="absolute bottom-[11px] right-[25px] w-[10px] h-[10px]">
        <img src="https://www.figma.com/api/mcp/asset/4a5ae263-7630-48df-8889-74efd245c30e" alt="" class="w-full h-full" />
      </div>
      <div class="absolute bottom-[17px] left-[3px] w-[14px] h-[11px]">
        <img :src="beanData.backIcon" alt="" class="w-full h-full" />
      </div>
    </div>
    
    <!-- Tasting Note 标题 -->
    <div class="absolute left-[23px] top-[438px] flex items-center gap-2">
      <div class="w-4 h-4">
        <img src="https://www.figma.com/api/mcp/asset/c4bb28a6-6657-4388-a82a-dbc0421f85b4" alt="" class="w-full h-full" />
      </div>
      <p class="font-inria font-bold text-xl leading-[22px] text-black m-0">Tasing Note</p>
    </div>
    
    <!-- 风味标签 -->
    <div class="absolute left-[45px] top-[476px] w-[353px] h-[36px] flex items-center justify-between">
      <div v-for="(flavor, idx) in beanData.flavors" :key="idx" class="flex items-center gap-2">
        <p class="font-pingfang font-thin text-lg leading-[24px] text-black whitespace-pre-wrap">{{ flavor.name }}</p>
        <img v-if="flavor.icon" :src="flavor.icon" alt="" class="w-[32px] h-[32px]" />
      </div>
    </div>
    
    <!-- Flavor Profile -->
    <FlavorProfile class="absolute left-[45px] top-[525px] w-[307px] h-[44px]" :data="beanData.profile" />
    
    <!-- Roasting Level 标题 -->
    <div class="absolute left-[23px] top-[597px] flex items-center gap-2">
      <div class="w-4 h-4">
        <img src="https://www.figma.com/api/mcp/asset/c4bb28a6-6657-4388-a82a-dbc0421f85b4" alt="" class="w-full h-full" />
      </div>
      <p class="font-inria font-bold text-xl leading-[22px] text-black m-0">Roasting Level</p>
    </div>
    
    <!-- 烘焙程度指示器 -->
    <RoastingLevel class="absolute left-[23px] top-[635px] w-[393px] h-[28px]" :level="beanData.roastLevel" />
    
    <!-- Degassing Period 标题 -->
    <div class="absolute left-[23px] top-[691px] flex items-center gap-2">
      <div class="w-4 h-4">
        <img src="https://www.figma.com/api/mcp/asset/c4bb28a6-6657-4388-a82a-dbc0421f85b4" alt="" class="w-full h-full" />
      </div>
      <p class="font-inria font-bold text-xl leading-[22px] text-black m-0">Degassing Period</p>
    </div>
    
    <!-- 日历滚动区域 -->
    <div class="absolute left-[25px] top-[729px] w-[393px] h-[227px] overflow-y-auto overflow-x-hidden scrollbar-hide">
      <CalendarView />
    </div>
    
    <HomeIndicator />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import StatusBar from '@/components/StatusBar.vue'
import HomeIndicator from '@/components/HomeIndicator.vue'
import FlavorProfile from '@/components/FlavorProfile.vue'
import RoastingLevel from '@/components/RoastingLevel.vue'
import CalendarView from '@/components/CalendarView.vue'

const route = useRoute()
const beanId = computed(() => route.params.id)

const backgroundShape = 'https://www.figma.com/api/mcp/asset/da2f91d2-4afb-489a-9044-bd5fa1ae13f1'

const beanDataMap = {
  dou1: {
    title: 'Anthracite Coffee',
    subtitle: '夏目漱石',
    origins: ['危地马拉 埃塞尔比亚', '哥伦比亚'],
    roastDate: '14/09/2025',
    image: 'https://www.figma.com/api/mcp/asset/d7fad2d2-532d-41ad-8ec7-fd98c69f4a53',
    backIcon: 'https://www.figma.com/api/mcp/asset/fda5c993-dec4-4b54-a9e5-9a3f653810af',
    flavors: [
      { name: '柑橘', icon: '' },
      { name: '杏仁', icon: 'https://www.figma.com/api/mcp/asset/97bda779-5ca0-49dc-9412-d08911b535c4' },
      { name: '牛奶巧克力', icon: 'https://www.figma.com/api/mcp/asset/b1d15eeb-57cf-40d8-a102-e8d57b2b42c2' }
    ],
    profile: { acidity: 80, sweetness: 70, body: 60, bitterness: 50 },
    roastLevel: 70
  },
  dou2: {
    title: 'Captain George',
    subtitle: '黑猫',
    origins: ['哥伦比亚 洪都拉斯', '埃塞俄比亚'],
    roastDate: '14/09/2025',
    image: 'https://www.figma.com/api/mcp/asset/87fbb67f-8ca9-4b21-92ca-98d4c4cab0aa',
    backIcon: 'https://www.figma.com/api/mcp/asset/efc55184-7403-42e0-9942-229de99f1124',
    flavors: [
      { name: '黄油', icon: '' },
      { name: '坚果', icon: 'https://www.figma.com/api/mcp/asset/a117d37c-596b-496a-99bb-b8431def3c21' },
      { name: '牛奶巧克力', icon: 'https://www.figma.com/api/mcp/asset/b1d15eeb-57cf-40d8-a102-e8d57b2b42c2' }
    ],
    profile: { acidity: 60, sweetness: 85, body: 70, bitterness: 55 },
    roastLevel: 60
  }
}

const beanData = computed(() => beanDataMap[beanId.value] || beanDataMap.dou1)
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
