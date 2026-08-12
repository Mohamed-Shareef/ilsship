export const FORMSPREE_FORM_ID = 'xdengzrw'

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
