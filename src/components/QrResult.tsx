import { Check, Copy, Download, RotateCcw } from 'lucide-react'

type QrResultProps = {
  content: string
  dataUrl: string
  copied: boolean
  copyError: string | null
  onDownload: () => void
  onCopy: () => void
  onReset: () => void
}

export function QrResult({
  content,
  dataUrl,
  copied,
  copyError,
  onDownload,
  onCopy,
  onReset,
}: QrResultProps) {
  return (
    <section aria-live="polite" className="mt-8 border-t border-slate-200 pt-8">
      <h2 className="text-lg font-semibold text-slate-900">Seu QR Code</h2>
      <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <img
          src={dataUrl}
          alt="QR Code gerado"
          width={1024}
          height={1024}
          className="mx-auto h-auto w-full max-w-xs"
        />
      </div>
      <div className="mt-4 rounded-xl bg-slate-50 px-4 py-3">
        <p className="text-xs font-medium tracking-wide text-slate-500 uppercase">
          Conteúdo codificado
        </p>
        <p className="mt-2 text-sm break-all text-slate-800">{content}</p>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <button
          type="button"
          onClick={onDownload}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
        >
          <Download className="size-4" aria-hidden="true" />
          Baixar PNG
        </button>
        <button
          type="button"
          onClick={onCopy}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-slate-50"
        >
          {copied ? (
            <Check className="size-4" aria-hidden="true" />
          ) : (
            <Copy className="size-4" aria-hidden="true" />
          )}
          {copied ? 'Copiado' : 'Copiar conteúdo'}
        </button>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-slate-50"
        >
          <RotateCcw className="size-4" aria-hidden="true" />
          Gerar novo QR Code
        </button>
      </div>
      {copyError ? (
        <p role="alert" className="mt-3 text-sm text-red-600">
          {copyError}
        </p>
      ) : null}
    </section>
  )
}
