import { QrCode } from 'lucide-react'

export function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-3 px-4 py-8 text-center sm:py-10">
        <div className="flex items-center gap-3">
          <span className="flex size-11 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-sm">
            <QrCode className="size-6" aria-hidden="true" />
          </span>
          <p className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
            QR Code Generator
          </p>
        </div>
        <p className="max-w-md text-sm leading-6 text-slate-600 sm:text-base">
          Gere QR Codes gratuitos, permanentes e sem expiração.
        </p>
      </div>
    </header>
  )
}
