import Reveal from '../components/Reveal.jsx'
import PageHero from '../components/PageHero.jsx'
import { MotionLink, hoverScale, tapScale, springTransition } from '../components/Motion.jsx'
import vessel from '../assets/vessel2.jpg'

export default function AboutUs() {
  return (
    <div>
      <PageHero
        eyebrow="Company"
        title="About Us"
        subtitle="Established in 2018, delivering comprehensive logistics and maritime support across Oman and the UAE."
      />

      <section className="bg-white px-6 py-24 transition-colors duration-300 dark:bg-ink-950">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 md:grid-cols-2">
          <Reveal direction="right">
            <img
              src={vessel}
              alt="Container terminal at night"
              className="aspect-[4/3] w-full rounded-xl object-cover shadow-lg"
            />
          </Reveal>
          <Reveal direction="left">
            <p className="font-reading text-xl text-ink-600 dark:text-ink-50">
              Integrated Logistics Support (ILS) is a premier provider of comprehensive logistics
              and support services designed for the maritime sector. Our expertise lies in
              facilitating the efficient and effective operation of vessels through a diverse
              array of solutions that cater to the evolving requirements of our clientele.
            </p>
            <p className="mt-4 font-reading text-xl text-ink-600 dark:text-ink-50">
              Focusing on safety, operational performance, and reduced downtime, ILS offers
              superior technical assistance, integrated transportation services, and meticulous
              logistics management. Our dedicated team is committed to delivering professional
              support throughout all phases of your maritime operations.
            </p>
            <p className="mt-4 font-reading text-xl text-ink-600 dark:text-ink-50">
              Building on years of trusted operations in Oman, ILS has expanded into the United
              Arab Emirates, bringing the same smooth experience, expert counsel, and unwavering
              dedication to excellence to one of the world's most dynamic maritime hubs.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-ink-50 px-6 py-24 transition-colors duration-300 dark:bg-ink-900">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-2">
          <Reveal direction="right">
            <div className="h-full rounded-2xl border border-white/60 bg-white/70 p-8 shadow-[0_8px_30px_-12px_rgba(15,27,46,0.15)] backdrop-blur-md dark:border-white/10 dark:bg-ink-900/60">
              <p className="mb-3 text-2xl font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">
                  Our Mission
                </p>
              <p className="font-reading text-xl text-ink-700 dark:text-ink-50">
                Our mission is to ensure uninterrupted operations underpinned by a deep
                understanding of local conditions and strong connections with port authorities of
                Free Zones in the Sultanate of Oman. This approach empowers us to assist our
                clients in efficiently managing and mitigating their global operational,
                financial, and compliance risks.
              </p>
            </div>
          </Reveal>
          <Reveal direction="left">
            <div className="h-full rounded-2xl border border-white/60 bg-white/70 p-8 shadow-[0_8px_30px_-12px_rgba(15,27,46,0.15)] backdrop-blur-md dark:border-white/10 dark:bg-ink-900/60">
              <p className="mb-3 text-2xl font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">
                Our Vision
              </p>
              <p className="font-reading text-xl text-ink-700 dark:text-ink-50">
                Our vision is to serve as a global beacon in Project and Inland Logistics,
                adhering to our fundamental principles of exceptional service and the promotion
                of safe and sustainable practices.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink-900 py-24">
        <img
          src="/images/operations-worker.jpg"
          alt="Operations staff tracking cargo with a clipboard"
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-900/80 to-ink-900/40" />
        <Reveal className="relative mx-auto max-w-2xl px-6 text-center">
          <p className="mb-3 text-[16px] sm:text-[17px] lg:text-[18px] font-semibold uppercase tracking-wider text-brand-400">On the Ground</p>
          <h2 className="font-display text-[28px] sm:text-[38px] lg:text-[44px] font-bold text-white">
            Hands-on operations, at every port we serve.
          </h2>
          <p className="mt-4 font-reading text-xl text-ink-200">
            From cargo tracking to documentation, our operations teams are on-site coordinating
            every detail of your vessel's call.
          </p>
        </Reveal>
      </section>

      <section className="bg-white px-6 py-20 text-center transition-colors duration-300 dark:bg-ink-950">
        <Reveal className="mx-auto max-w-2xl">
          <h2 className="font-display text-[28px] sm:text-[38px] lg:text-[44px] font-bold text-ink-900 dark:text-white">
            Partner with a team that knows every port we serve.
          </h2>
          <p className="mt-4 font-reading text-xl text-ink-600 dark:text-ink-50">
            Contact us today to learn more about how ILS can support your journey.
          </p>
          <MotionLink
            to="/contact"
            whileHover={hoverScale}
            whileTap={tapScale}
            transition={springTransition}
            className="mt-6 inline-block rounded-full bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white"
          >
            Contact Us
          </MotionLink>
        </Reveal>
      </section>
    </div>
  )
}
