import { Events } from '@/components/landing/events'
import { Formats } from '@/components/landing/formats'
import { Faq } from '@/components/landing/faq'
import { GroupRates } from '@/components/landing/group-rates'
import { Gyms } from '@/components/landing/gyms'
import { Hero } from '@/components/landing/hero'
import { HowItWorks } from '@/components/landing/how-it-works'
import { Nutrition } from '@/components/landing/nutrition'
import { Partners } from '@/components/landing/partners'
import { MomentGallery } from '@/components/landing/moment-gallery'
import { SiteFooter } from '@/components/landing/site-footer'
import { TrainingPaths } from '@/components/landing/training-paths'
import { SiteHeader } from '@/components/landing/site-header'
import { Trainers } from '@/components/landing/trainers'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <HowItWorks />
        <Formats />
        <Trainers />
        <MomentGallery />
        <TrainingPaths />
        <GroupRates />
        <Nutrition />
        <Events />
        <Gyms />
        <Partners />
        <Faq />
      </main>
      <SiteFooter />
    </>
  )
}
