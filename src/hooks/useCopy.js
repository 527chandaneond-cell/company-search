import { useState } from 'react'

async function writeClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text)
  // Fallback for plain http, e.g. testing on a phone over Wi-Fi.
  const box = document.createElement('textarea')
  box.value = text
  document.body.appendChild(box)
  box.select()
  const ok = document.execCommand('copy')
  box.remove()
  if (!ok) throw new Error('Copy failed')
}

// status is '', 'copied' or 'failed', and resets after a moment.
export function useCopy() {
  const [status, setStatus] = useState('')

  async function copy(text) {
    try {
      await writeClipboard(text)
      setStatus('copied')
    } catch {
      setStatus('failed')
    }
    setTimeout(() => setStatus(''), 1800)
  }

  return [status, copy]
}
