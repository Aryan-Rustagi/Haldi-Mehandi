"use client";
import { VenueLink } from "@/components/VenueLink";

import { motion } from "framer-motion";
import { CELEBRATION_EVENTS, EVENT_CONFIG } from "@/constants/event";
import { IndianLotusOrnament } from "@/components/MandalaMotifs";
import { CeremonyArt } from "@/components/CeremonyArt";
import { SILK_EASE } from "@/lib/motion";



export function CelebrationsSection({
  prefersReducedMotion,
}: {
  prefersReducedMotion: boolean;
}) {
  const { date, celebrations } = EVENT_CONFIG;

  return (
    <section id="celebrations" className="programme">
      <header className="mx-auto max-w-xl">
        <div>
          <IndianLotusOrnament className="mx-auto h-9 w-40 text-gold" />
          <p>{date.display}</p>
        </div>

        <h2>{celebrations.heading}</h2>

        <div
          className="mt-2 font-serif text-xl font-semibold text-ink-soft"
        >
          <VenueLink />
        </div>
      </header>

      <div className="ceremonies">
        {CELEBRATION_EVENTS.map((event) => {

          return (
            <motion.article
              key={event.id}
              id={event.id}
              viewport={{ once: true, amount: "some" }}
              onViewportEnter={(entry) => entry?.target.classList.add("arrived")}
              whileHover={prefersReducedMotion ? undefined : { y: -6, scale: 1.012 }}
              transition={{ duration: 0.45, ease: SILK_EASE }}
            >
              <CeremonyArt id={event.id} />
              <div className="chapter">
                {event.chapter}
              </div>
              <h3>{event.name}</h3>
              <p className="ceremony-time">
                {event.time}
              </p>
              <p className="ceremony-copy">
                {event.description}
              </p>
              <p className="dress-tag">
                <span>Attire &middot; {event.dressCode}</span>
              </p>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}





