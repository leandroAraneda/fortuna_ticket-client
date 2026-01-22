import { Suspense } from "react"
import Hero from "./components/Hero"
import ActiveRaffles from "./components/ActiveRaffles"
import HowItWorks from "./components/HowItWorks"

export default function Home() {
  return (
    <main>
      <Hero />
      <Suspense
        fallback={
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
          </div>
        }
      >
        <ActiveRaffles />
      </Suspense>
      <HowItWorks />
    </main>
  )
}