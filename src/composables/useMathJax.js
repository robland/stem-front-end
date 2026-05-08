import { onMounted, nextTick } from "vue"

export function useMathJax() {
  const renderMath = async () => {
    await nextTick()
    if (window.MathJax) {
      window.MathJax.typesetPromise()
    }
  }

  onMounted(() => {
    if (window.MathJax) {
      window.MathJax.typesetPromise()
    }
  })

  return { renderMath }
}