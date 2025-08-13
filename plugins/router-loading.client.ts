export default defineNuxtPlugin((nuxtApp) => {
  const loading = useState('loading', () => false)

  nuxtApp.$router.beforeEach((to: boolean, from: boolean, next: any) => {
    loading.value = true
    next()
  })

  nuxtApp.$router.afterEach(() => {
    setTimeout(() => {
      loading.value = false
    }, 500)
  })
})
