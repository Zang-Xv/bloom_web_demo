<template>
  <div class="relative w-full h-full">
    <!-- 两个日历卡片背景 -->
    <div class="absolute top-0 left-0 right-0 h-[513px] bg-white rounded-card"></div>
    <div class="absolute top-[573px] left-0 right-0 h-[513px] bg-white rounded-card"></div>
    
    <!-- 第一个日历 (September) -->
    <div class="absolute top-[25px] left-[19px] w-[363px] h-[848px]">
      <p class="font-praise text-[28px] leading-[22px] text-black text-center mb-6">September</p>
      
      <!-- 星期标题 -->
      <div class="flex justify-between font-inria font-bold text-lg leading-[22px] text-black mb-4 px-[13px]">
        <span>Mon</span>
        <span>Tue</span>
        <span>Wed</span>
        <span>Thu</span>
        <span>Fri</span>
        <span>Sat</span>
        <span>Sun</span>
      </div>
      
      <!-- 日期网格 -->
      <div class="grid grid-cols-7 gap-y-4 font-inria text-xl leading-[22px] text-black text-center px-[26px]">
        <span v-for="day in 30" :key="`sep-${day}`">{{ day }}</span>
      </div>
      
      <!-- 状态标记 (Degassing Period, Optimal Drinking, etc.) -->
      <div class="absolute top-[251px] left-0 right-0 h-[38px] bg-[rgba(110,189,118,0.4)] rounded-[90px]"></div>
      <div class="absolute top-[334px] left-0 w-[40.77%] h-[38px] bg-[rgba(110,189,118,0.4)] rounded-[90px]"></div>
      <div class="absolute top-[334px] right-0 w-[40.77%] h-[38px] bg-[rgba(255,133,2,0.4)] rounded-[90px]"></div>
      <div class="absolute top-[409px] left-0 w-[29.48%] h-[38px] bg-[rgba(255,133,2,0.4)] rounded-[90px]"></div>
      
      <!-- 图例说明 -->
      <div class="absolute top-[199px] left-[11px] flex items-center gap-2">
        <div class="w-[10px] h-[10px]">
          <img src="https://www.figma.com/api/mcp/asset/4a5ae263-7630-48df-8889-74efd245c30e" alt="" class="w-full h-full" />
        </div>
        <p class="font-inria font-light text-sm leading-[22px] text-black">Degassing Period</p>
      </div>
      <div class="absolute top-[365px] left-[15px] flex items-center gap-2">
        <div class="w-[10px] h-[10px]">
          <img src="https://www.figma.com/api/mcp/asset/febb575b-2d23-44b2-952b-91197d9639fe" alt="" class="w-full h-full" />
        </div>
        <p class="font-inria font-light text-sm leading-[22px] text-black">Optimal Drinking</p>
      </div>
    </div>
    
    <!-- 第二个日历 (October) -->
    <div class="absolute top-[573px] left-[19px] w-[363px] h-[500px]">
      <p class="font-praise text-[28px] leading-[22px] text-black text-center mb-6">October</p>
      
      <!-- 星期标题 -->
      <div class="flex justify-between font-inria font-bold text-lg leading-[22px] text-black mb-4 px-[13px]">
        <span>Mon</span>
        <span>Tue</span>
        <span>Wed</span>
        <span>Thu</span>
        <span>Fri</span>
        <span>Sat</span>
        <span>Sun</span>
      </div>
      
      <!-- 日期网格 -->
      <div class="grid grid-cols-7 gap-y-4 font-inria text-xl leading-[22px] text-black text-center px-[26px]">
        <span v-for="day in 31" :key="`oct-${day}`">{{ day }}</span>
      </div>
      
      <!-- 状态标记 -->
      <div class="absolute top-[660px] w-[58.12%] h-[38px] bg-[rgba(255,133,2,0.4)] rounded-[90px]"></div>
      <div class="absolute top-[743px] w-full h-[38px] bg-[rgba(131,101,70,0.4)] rounded-[90px]"></div>
      <div class="absolute top-[826px] w-[85.95%] h-[38px] bg-[rgba(131,101,70,0.4)] rounded-[90px]"></div>
      
      <!-- 图例说明 -->
      <div class="absolute top-[691px] left-[11px] flex items-center gap-2">
        <div class="w-[10px] h-[10px]">
          <img src="https://www.figma.com/api/mcp/asset/b2405862-f813-44f6-9627-aa1f8ae68960" alt="" class="w-full h-full" />
        </div>
        <p class="font-inria font-light text-sm leading-[22px] text-black">Past Peak Period</p>
      </div>
    </div>
  </div>
</template>

<script setup>
// 日历视图组件，显示咖啡豆的养豆期、最佳饮用期等信息
</script>
