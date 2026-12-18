import { useState } from 'react'

export const FORMSPREE_FORM_ID = 'xvkrbrjk'

export async function submitToFormspree(formEl) {
  if (FORMSPREE_FORM_ID === 'YOUR_FORM_ID') {
    throw new Error('not-configured')
  }

  const res = await fetch(`https://formspree.io/f/${FORMSPREE_FORM_ID}`, {
    method: 'POST',
    body: new FormData(formEl),
    headers: { Accept: 'application/json' },
  })

  if (!res.ok) {
    const data = await res.json().catch(() => null)
    throw new Error(data?.errors?.map((e) => e.message).join(', ') || 'submit-failed')
  }
}

const MIN_GAP_MS = 15000
let lastSent = 0

// idle | sending | sent | error
export function useFormspree() {
  const [status, setStatus] = useState('idle')
  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.target
    // A filled honeypot means a bot: pretend it worked and send nothing.
    if (form.elements._gotcha && form.elements._gotcha.value) return setStatus('sent')
    // Block rapid repeat submissions from the same page.
    if (Date.now() - lastSent < MIN_GAP_MS) return setStatus('error')
    setStatus('sending')
    try {
      await submitToFormspree(form)
      lastSent = Date.now()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }
  return { status, handleSubmit, sending: status === 'sending' }
}
