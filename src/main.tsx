import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const root = createRoot(document.getElementById('root')!)

root.render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// شاشة البداية: بتتشال أول ما التطبيق يرسم، لكن مش قبل ما تعدّي لحظة قصيرة
// عشان ما تبقاش وميض بيلمع ويختفي. لو الجهاز بطيء والتطبيق اتأخر، بتتشال على طول.
const SPLASH_MIN_MS = 700

requestAnimationFrame(() => {
  const splash = document.getElementById('splash')
  if (!splash) return
  const wait = Math.max(0, SPLASH_MIN_MS - performance.now())
  window.setTimeout(() => {
    splash.classList.add('splash-hide')
    window.setTimeout(() => splash.remove(), 400)
  }, wait)
})

// الـ service worker: بيخلي الموقع يشتغل أوفلاين وبيتحدّث لوحده مع كل نشر.
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  const hadController = Boolean(navigator.serviceWorker.controller)
  let reloading = false
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController || reloading) return
    reloading = true
    window.location.reload()
  })
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register(`${import.meta.env.BASE_URL}sw.js`, { scope: import.meta.env.BASE_URL })
      .catch(() => {
        /* المتصفح مش بيدعم أو التسجيل فشل؛ الموقع بيفضل شغال عادي */
      })
  })
}
