import Image from 'next/image'
import { WHATSAPP_URL } from './site-data'

export function FloatingButtons() {
  return (
    <div className="fixed bottom-5 right-4 z-50 flex flex-col gap-3 sm:bottom-6 sm:right-6">
      <div className="relative size-14">
        <span
          aria-hidden="true"
          className="whatsapp-ring pointer-events-none absolute inset-0 rounded-full"
        />
        <span
          aria-hidden="true"
          className="whatsapp-ring whatsapp-ring-delayed pointer-events-none absolute inset-0 rounded-full"
        />
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Narendar Home Tuitions Rampally on WhatsApp"
          className="whatsapp-blink relative block size-14 overflow-hidden rounded-full shadow-lg shadow-black/20 transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-whatsapp/40"
        >
          <Image
            src="/whatsapp-icon.png"
            alt=""
            width={256}
            height={256}
            className="size-14 rounded-full object-cover"
          />
        </a>
      </div>
    </div>
  )
}
