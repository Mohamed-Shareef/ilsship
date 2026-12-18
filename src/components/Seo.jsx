import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { subServices } from '../data/subServices.js'

// The live address of the site. Also used in index.html, robots.txt and sitemap.xml.
const SITE_URL = 'https://www.ilsshipping.ae'
const SITE_NAME = 'ILS Shipping Services'

const pages = {
  '/': [
    'Ship Agency & Cargo Logistics in Oman and UAE',
    'ILS Shipping Services provides ship agency, cargo logistics and marine support across Oman and the UAE, with a 24/7 operations desk.',
  ],
  '/about': [
    'About Us',
    'ILS was established in 2018 in Salalah, Oman, and now serves Fujairah, Khorfakkan and Ras Al Khaimah in the UAE.',
  ],
  '/contact': [
    'Contact Us',
    'Send a client enquiry or vessel nomination to ILS Shipping Services. Ship agency and logistics support in Oman and the UAE.',
  ],
  '/services/ship-agency-services': [
    'Ship Agency Services in Oman and UAE',
    'Port agency, husbanding, clearance, crew change and immigration assistance at ports in Oman and the UAE.',
  ],
  '/services/cargo-logistics': [
    'Cargo Logistics in Oman and UAE',
    'Cargo handling, clearing and forwarding, customs clearance, warehousing and inland transport, including dry bulk cargoes.',
  ],
  '/services/marine-technical-services': [
    'Marine Technical Services',
    'Dry dock coordination, underwater hull cleaning, tank and hold cleaning and vessel repairs.',
  ],
  '/services/marine-support-services': [
    'Marine Support Services',
    'Bunkering, fresh water, provisions, spare parts, sludge disposal and crew support for vessels in port.',
  ],
}

function metaFor(path) {
  if (pages[path]) return pages[path]
  const sub = subServices.find((s) => path === `/services/${s.parent}/${s.slug}`)
  return sub ? [sub.title, sub.summary] : null
}

// Updates the tag if it is there, otherwise creates it.
function setTag(tag, key, id, attr, value) {
  let el = document.head.querySelector(`${tag}[${key}="${id}"]`)
  if (!el) {
    el = document.createElement(tag)
    el.setAttribute(key, id)
    document.head.appendChild(el)
  }
  el.setAttribute(attr, value)
}

export default function Seo() {
  const { pathname } = useLocation()

  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/'
    const found = metaFor(path)
    const [name, description] = found || ['Page not found', 'The page you were looking for does not exist.']
    const title = `${name} | ${SITE_NAME}`
    const url = SITE_URL + (path === '/' ? '/' : path)

    document.title = title
    const tags = [
      ['name', 'description', description],
      ['name', 'robots', found ? 'index, follow' : 'noindex'],
      ['property', 'og:title', title],
      ['property', 'og:description', description],
      ['property', 'og:url', url],
      ['name', 'twitter:title', title],
      ['name', 'twitter:description', description],
    ]
    for (const [key, id, value] of tags) setTag('meta', key, id, 'content', value)
    setTag('link', 'rel', 'canonical', 'href', url)
  }, [pathname])

  return null
}
