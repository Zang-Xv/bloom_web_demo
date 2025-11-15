<template>
  <div class="absolute top-0 left-0 w-full h-[62px] pt-[21px] box-border">
    <div class="flex items-center justify-between w-full h-full">
      <div class="flex-1 flex items-center justify-center gap-2.5 min-h-0 min-w-0 pl-4 pr-1.5">
        <p class="font-sf-pro font-semibold text-[17px] leading-[22px] text-black text-center shrink-0 m-0">
          9:41
        </p>
      </div>
      <div class="w-[124px] h-2.5 shrink-0"></div>
      <div class="flex-1 flex items-center justify-center gap-[7px] min-h-0 min-w-0 pl-1.5 pr-4">
        <div class="w-[19.2px] h-[12.226px] shrink-0">
          <img :src="cellularIcon" alt="" class="block w-full h-full max-w-none" />
        </div>
        <div class="w-[17.142px] h-[12.328px] shrink-0">
          <img :src="wifiIcon" alt="" class="block w-full h-full max-w-none" />
        </div>
        <div class="w-[27.328px] h-[13px] shrink-0">
          <img :src="batteryIcon" alt="" class="block w-full h-full max-w-none" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// 使用 Figma 提供的图标
const cellularIcon = 'https://www.figma.com/api/mcp/asset/8de714e2-23a2-4f80-a8d5-7715d14fcfdc'
const wifiIcon = 'https://www.figma.com/api/mcp/asset/b796832f-d406-4641-80b6-735c2ef6f268'
const batteryIcon = 'https://www.figma.com/api/mcp/asset/670e5fc5-d601-45e8-ba05-530f53eb668f'
</script>
