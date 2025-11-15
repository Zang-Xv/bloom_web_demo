<template>
  <div class="relative w-60 h-[331px] shrink-0">
    <div class="absolute inset-0 bg-white rounded-card"></div>
    <p class="absolute left-1/2 top-7 -translate-x-1/2 font-inria font-bold text-xl leading-[22px] text-black text-center m-0 whitespace-nowrap">
      {{ title }}
    </p>
    <p class="absolute left-1/2 top-[57px] -translate-x-1/2 font-pingfang font-light text-base leading-[22px] text-black text-center m-0 whitespace-nowrap">
      {{ subtitle }}
    </p>
    <div v-if="image" class="absolute left-1/2 top-[101px] -translate-x-1/2 w-[70%] h-auto max-h-[210px]">
      <img :src="image" alt="" class="w-full h-full object-contain object-center" />
    </div>
    <div v-if="isAddCard" class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16">
      <img :src="addIcon" alt="" class="absolute inset-0 w-full h-full" />
      <img :src="addIconInner" alt="" class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6" />
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    default: ''
  },
  subtitle: {
    type: String,
    default: ''
  },
  image: {
    type: String,
    default: ''
  },
  isAddCard: {
    type: Boolean,
    default: false
  }
})

const addIcon = 'https://www.figma.com/api/mcp/asset/a685cd94-a2e1-4e5a-9142-5713e0d5ce8d'
const addIconInner = 'https://www.figma.com/api/mcp/asset/201e712f-19ee-4fbc-ad0e-56e5f1394040'
</script>
