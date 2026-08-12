const contacts = [
  { label: 'UAE', value: '+971 58 260 5383' },
]

const socials = [
  { label: 'YouTube', href: '#', icon: 'M23 7.5a4 4 0 0 0-2.8-2.8C18.4 4 12 4 12 4s-6.4 0-8.2.7A4 4 0 0 0 1 7.5 41 41 0 0 0 .5 12a41 41 0 0 0 .5 4.5 4 4 0 0 0 2.8 2.8C5.6 20 12 20 12 20s6.4 0 8.2-.7a4 4 0 0 0 2.8-2.8 41 41 0 0 0 .5-4.5 41 41 0 0 0-.5-4.5ZM9.7 15.3V8.7l6 3.3-6 3.3Z' },
  { label: 'LinkedIn', href: '#', icon: 'M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.1c.5-1 1.9-2 3.9-2 4.1 0 4.9 2.7 4.9 6.3V21h-4v-5.3c0-1.3 0-2.9-1.8-2.9-1.8 0-2 1.4-2 2.8V21h-4V9Z' },
  { label: 'Email', href: 'mailto:ilsshipping11@gmail.com', icon: 'M2 5h20v14H2V5Zm2 2.2V17h16V7.2l-8 5.6-8-5.6ZM4.6 6l7.4 5.2L19.4 6H4.6Z' },
]

export default function TopBar() {
  return (
    <div className="bg-brand-600 py-2 text-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-6 text-xs sm:text-sm">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          {contacts.map((c, i) => (
            <span key={i} className="flex items-center gap-1.5 whitespace-nowrap">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6.6 10.8c1.5 3 4 5.4 6.9 6.9l2.3-2.3c.3-.3.7-.4 1.1-.2 1.2.4 2.5.6 3.8.6.6 0 1 .4 1 1V21c0 .6-.4 1-1 1C10.5 22 2 13.5 2 3c0-.6.4-1 1-1h4.2c.6 0 1 .4 1 1 0 1.3.2 2.6.6 3.8.1.4 0 .8-.2 1.1L6.6 10.8Z" />
              </svg>
              {c.label} {c.value}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-2">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              aria-label={s.label}
              className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-brand-600 transition-transform hover:scale-110"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                <path d={s.icon} />
              </svg>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
