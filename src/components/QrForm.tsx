import type { RefObject } from 'react'
import { QrCode } from 'lucide-react'

type QrFormProps = {
  value: string
  error: string | null
  isGenerating: boolean
  inputRef: RefObject<HTMLTextAreaElement | null>
  onChange: (value: string) => void
  onSubmit: () => void
}

export function QrForm({ value, error, isGenerating, inputRef, onChange, onSubmit }: QrFormProps) {
  return (
    <form
      className="mt-6"
      onSubmit={(event) => {
        event.preventDefault()
        onSubmit()
      }}
    >
      <label htmlFor="qr-content" className="text-sm font-medium text-slate-700">
        Link ou texto
      </label>
      <textarea
        ref={inputRef}
        id="qr-content"
        name="content"
        rows={4}
        value={value}
        placeholder="https://exemplo.com ou qualquer texto"
        autoComplete="off"
        spellCheck={false}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? 'qr-content-error' : undefined}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 w-full resize-y rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-slate-900 focus:ring-2 focus:ring-slate-900/15"
      />
      {error ? (
        <p id="qr-content-error" role="alert" className="mt-2 text-sm text-red-600">
          {error}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={isGenerating}
        className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400"
      >
        <QrCode className="size-4" aria-hidden="true" />
        {isGenerating ? 'Gerando...' : 'Gerar QR Code'}
      </button>
    </form>
  )
}
