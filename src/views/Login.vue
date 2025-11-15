<template>
  <div class="relative w-[440px] h-[956px] bg-white rounded-page overflow-hidden">
    <!-- 背景图片 -->
    <div class="absolute left-[-151px] top-[-11px] w-[698px] h-[977px]">
      <img :src="bgImage" alt="" class="absolute inset-0 w-full h-full max-w-none object-cover object-center pointer-events-none" />
    </div>
    
    <!-- 遮罩层 -->
    <div class="absolute left-0 top-0 w-[441px] h-[980px] pointer-events-none">
      <img :src="overlayImage" alt="" class="block w-full h-full max-w-none" />
    </div>
    
    <StatusBar />
    
    <!-- Logo -->
    <h1 class="absolute left-1/2 top-[100px] -translate-x-1/2 w-64 h-20 font-praise text-[80px] font-normal leading-[1.2] text-white text-center whitespace-pre-wrap m-0">
      Bloom
    </h1>
    
    <!-- Name 输入框 -->
    <div class="absolute left-[41px] top-[340px] w-[360px] h-[92px]">
      <input 
        v-model="username" 
        type="text" 
        placeholder="" 
        class="absolute bottom-0 left-0 right-0 h-[52px] bg-white border-none rounded-button px-6 text-base outline-none"
      />
      <label class="absolute top-0 left-0 font-inria font-bold text-xl text-black leading-normal">
        Name
      </label>
    </div>
    
    <!-- Password 输入框 -->
    <div class="absolute left-[41px] top-[452px] w-[360px] h-[92px]">
      <input 
        v-model="password" 
        type="password" 
        placeholder="" 
        class="absolute bottom-0 left-0 right-0 h-[52px] bg-white border-none rounded-button px-6 text-base outline-none"
      />
      <label class="absolute top-0 left-0 font-inria font-bold text-xl text-black leading-normal">
        Password
      </label>
    </div>
    
    <!-- 记住密码 -->
    <div class="absolute left-[41px] top-[569px] flex items-center gap-[9px]">
      <div class="relative w-[18px] h-[18px] shrink-0">
        <div class="absolute inset-0 w-[18px] h-[18px] rounded-full bg-center bg-contain" 
             :style="{ backgroundImage: `url('https://www.figma.com/api/mcp/asset/58bf7da7-160c-4db9-8de3-36834444db8d')` }">
        </div>
        <div class="absolute left-[3px] top-[3px] w-3 h-3 rounded-full bg-center bg-contain"
             :style="{ backgroundImage: `url('https://www.figma.com/api/mcp/asset/a0fbc932-35c8-4310-9b17-8c0f6c9dd6ee')` }">
        </div>
      </div>
      <p class="font-inria font-light text-[10px] text-black leading-normal text-center m-0 max-w-[335px]">
        Please log in with your registered account. New users should sign up first.
      </p>
    </div>
    
    <!-- Sign Up 按钮 -->
    <button 
      @click="handleSignUp"
      class="absolute left-[41px] top-[767px] w-[360px] h-20 bg-white border-none rounded-button cursor-pointer transition-opacity hover:opacity-90 active:opacity-80"
    >
      <span class="font-praise text-[40px] font-normal text-black leading-normal">
        Sign Up
      </span>
    </button>
    
    <HomeIndicator />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import StatusBar from '@/components/StatusBar.vue'
import HomeIndicator from '@/components/HomeIndicator.vue'

const router = useRouter()
const userStore = useUserStore()

const username = ref('')
const password = ref('')

const bgImage = 'https://www.figma.com/api/mcp/asset/1f5b617b-939b-498d-88df-680fee80d511'
const overlayImage = 'https://www.figma.com/api/mcp/asset/c2507d31-ce69-4377-9027-59bd2d4c1eb7'

const handleSignUp = () => {
  if (username.value && password.value) {
    userStore.login(username.value, password.value)
    router.push('/camera')
  } else {
    alert('Please enter username and password')
  }
}
</script>
