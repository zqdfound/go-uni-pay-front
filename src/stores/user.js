import { defineStore } from 'pinia'
import { login, getCurrentAdmin } from '@/api'

export const useUserStore = defineStore('user', {
  state: () => ({
    token: localStorage.getItem('admin_token') || '',
    userInfo: JSON.parse(localStorage.getItem('admin_info') || '{}')
  }),

  actions: {
    async login(loginForm) {
      const res = await login(loginForm)
      this.token = res.data.token
      this.userInfo = res.data.admin
      localStorage.setItem('admin_token', res.data.token)
      localStorage.setItem('admin_info', JSON.stringify(res.data.admin))
      return res
    },

    async getUserInfo() {
      const res = await getCurrentAdmin()
      this.userInfo = res.data
      localStorage.setItem('admin_info', JSON.stringify(res.data))
      return res
    },

    logout() {
      this.token = ''
      this.userInfo = {}
      localStorage.removeItem('admin_token')
      localStorage.removeItem('admin_info')
    }
  },

  getters: {
    isLoggedIn: (state) => !!state.token
  }
})