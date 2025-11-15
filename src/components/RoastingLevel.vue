<template>
  <div class="relative w-full h-full">
    <!-- 背景白色轨道 -->
    <div class="absolute bottom-0 left-0 right-[7.38%] top-[28.57%] bg-white rounded-[90px]"></div>
    
    <!-- 黑色填充指示器 -->
    <div 
      class="absolute bottom-0 left-0 top-[28.57%] bg-black rounded-[90px]" 
      :style="{ right: `${100 - level}%` }"
    ></div>
    
    <!-- 右侧箭头图标 -->
    <div class="absolute bottom-0 right-0 top-0 w-[5.34%] flex items-center justify-center">
      <img src="https://www.figma.com/api/mcp/asset/f9512e70-acc7-432c-9307-6ee4ef7fb2a5" alt="" class="w-full h-full" />
    </div>
  </div>
</template>

<script setup>
defineProps({
  level: {
    type: Number,
    default: 70 // 0-100
  }
})
</script>
