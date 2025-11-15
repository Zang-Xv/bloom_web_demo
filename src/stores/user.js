import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUserStore = defineStore('user', () => {
  const user = ref(null)
  const isLoggedIn = ref(false)

  // 登录
  function login(username, password) {
    // 简单模拟登录
    user.value = {
      username,
      loginTime: new Date().toISOString()
    }
    isLoggedIn.value = true
    localStorage.setItem('bloom_user', JSON.stringify(user.value))
    return true
  }

  // 登出
  function logout() {
    user.value = null
    isLoggedIn.value = false
    localStorage.removeItem('bloom_user')
  }

  // 检查登录状态
  function checkAuth() {
    const savedUser = localStorage.getItem('bloom_user')
    if (savedUser) {
      user.value = JSON.parse(savedUser)
      isLoggedIn.value = true
    }
  }

  return {
    user,
    isLoggedIn,
    login,
    logout,
    checkAuth
  }
})
