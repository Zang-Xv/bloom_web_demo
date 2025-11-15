<template>
  <div class="relative w-full h-full">
    <!-- 酸度 Acidity -->
    <p class="absolute top-0 left-0 font-inria font-bold text-sm leading-[22px] text-black">Acidity</p>
    <div class="absolute top-[8px] right-[293px] w-[14px] h-[4px]">
      <img src="https://www.figma.com/api/mcp/asset/bd970451-fabb-4b34-80cd-37a7ef9996e1" alt="" class="w-full h-full" />
    </div>
    
    <!-- 甜度 Sweetness -->
    <p class="absolute bottom-0 left-0 font-inria font-bold text-sm leading-[22px] text-black">Sweetness</p>
    <div class="absolute bottom-[6px] right-[293px] w-[14px] h-[4px]">
      <img src="https://www.figma.com/api/mcp/asset/9639bc04-57d5-4d8f-bfd1-f71f59d49991" alt="" class="w-full h-full" />
    </div>
    
    <!-- Body 醇厚度 -->
    <p class="absolute top-0 right-[89px] font-inria font-bold text-sm leading-[22px] text-black">Body</p>
    <div class="absolute top-[8px] right-0 w-[14px] h-[4px]">
      <img src="https://www.figma.com/api/mcp/asset/2773384b-744b-41e1-b32d-dd95360fb99d" alt="" class="w-full h-full" />
    </div>
    
    <!-- 苦度 Bitterness -->
    <p class="absolute bottom-0 right-[54px] font-inria font-bold text-sm leading-[22px] text-black">Bitterness</p>
    <div class="absolute bottom-[6px] right-[206px] w-[14px] h-[4px]">
      <img src="https://www.figma.com/api/mcp/asset/5c6b7c9a-b99c-4f18-84e3-1212844b36fd" alt="" class="w-full h-full" />
    </div>
  </div>
</template>

<script setup>
defineProps({
  data: {
    type: Object,
    default: () => ({ acidity: 80, sweetness: 70, body: 60, bitterness: 50 })
  }
})
</script>
