"use client"

import Link from "next/link"

export default function Homepage() {
  return(
    <section className="min-h-screen flex flex-col items-center justify-center px-6 md:px-2">
      <p className="font-body text-2xl md:text-3xl text-foreground tracking-[0.2em]">
        Structured recovery.
      </p>
      <p className="font-body mt-6 text-sm md:text-base text-foreground-secondary tracking-[0.15em]">
        For after training.
      </p>
      <Link href="/protocol-entry">
        <button
          className="font-mono mt-8 px-3 py-2 border border-foreground text-foreground hover:bg-foreground hover:text-black transition-colors duration-600 active:bg-foreground active:text-black touch-manipulation  active:duration-300 tracking-wider text-sm cursor-pointer"
        >
          PROTOCOL ENTRY
        </button>
      </Link>
    </section>
  )
}