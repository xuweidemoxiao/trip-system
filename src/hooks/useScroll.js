import { onMounted, onUnmounted, ref } from "vue"
import { throttle } from 'underscore'

export default function useScroll(elRef) {
  let el = window

  const reachBottom = ref(false)
  const clientHeight = ref(0)
  const scrollHeight = ref(0)
  const scrollTop = ref(0)

  
  const handleScroll = throttle(() => {
    if(el === window) {
      clientHeight.value = document.documentElement.clientHeight
      scrollHeight.value = document.documentElement.scrollHeight
      scrollTop.value = document.documentElement.scrollTop
    }
    else {
      clientHeight.value = el.clientHeight
      scrollHeight.value = el.scrollHeight
      scrollTop.value = el.scrollTop
    }
    if(clientHeight.value + scrollTop.value >= scrollHeight.value - 60) {
        reachBottom.value = true
    }
  }, 300)

  onMounted(() => {
    if(elRef) el = elRef.value
    el.addEventListener('scroll', handleScroll)
  })

  onUnmounted(() => {
    el.removeEventListener('scroll', handleScroll)
  })

  return { reachBottom, clientHeight, scrollHeight, scrollTop }
}