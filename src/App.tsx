import { useEffect, useRef, useState } from 'react'
import { Footer } from './components/Footer.tsx'
import { Header } from './components/Header.tsx'
import { QrForm } from './components/QrForm.tsx'
import { QrResult } from './components/QrResult.tsx'
import { copyContent } from './lib/copyContent.ts'
import { downloadQrCode } from './lib/downloadQrCode.ts'
import { generateQrCode } from './lib/generateQrCode.ts'
import { validateContent } from './lib/validateContent.ts'

const COPY_ERROR_MESSAGE = 'Não foi possível copiar. Selecione o conteúdo e copie manualmente.'

export default function App() {
  const [value, setValue] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [result, setResult] = useState<{ content: string; dataUrl: string } | null>(null)
  const [copied, setCopied] = useState(false)
  const [copyError, setCopyError] = useState<string | null>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (!copied) {
      return
    }

    const timeoutId = window.setTimeout(() => setCopied(false), 2000)
    return () => window.clearTimeout(timeoutId)
  }, [copied])

  async function handleGenerate() {
    const validation = validateContent(value)

    if (!validation.ok) {
      setError(validation.error)
      setResult(null)
      setCopied(false)
      setCopyError(null)
      return
    }

    setError(null)
    setCopied(false)
    setCopyError(null)
    setIsGenerating(true)

    try {
      const dataUrl = await generateQrCode(validation.content)
      setResult({ content: validation.content, dataUrl })
    } catch (generationError) {
      setResult(null)
      setError(
        generationError instanceof Error
          ? generationError.message
          : 'Não foi possível gerar o QR Code. Tente novamente.',
      )
    } finally {
      setIsGenerating(false)
    }
  }

  function handleReset() {
    setValue('')
    setResult(null)
    setError(null)
    setCopied(false)
    setCopyError(null)
    inputRef.current?.focus()
  }

  async function handleCopy() {
    if (!result) {
      return
    }

    try {
      await copyContent(result.content)
      setCopied(true)
      setCopyError(null)
    } catch {
      setCopied(false)
      setCopyError(COPY_ERROR_MESSAGE)
    }
  }

  return (
    <div className="flex min-h-svh flex-col bg-slate-50 text-slate-900">
      <Header />
      <main className="mx-auto w-full max-w-xl flex-1 px-4 py-8 sm:py-12">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            Crie seu QR Code gratuitamente
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-600 sm:text-base">
            Insira um link ou qualquer texto para gerar seu QR Code.
          </p>
          <QrForm
            value={value}
            error={error}
            isGenerating={isGenerating}
            inputRef={inputRef}
            onChange={(nextValue) => {
              setValue(nextValue)
              if (error) {
                setError(null)
              }
            }}
            onSubmit={() => {
              void handleGenerate()
            }}
          />
          {result ? (
            <QrResult
              content={result.content}
              dataUrl={result.dataUrl}
              copied={copied}
              copyError={copyError}
              onDownload={() => downloadQrCode(result.dataUrl)}
              onCopy={() => {
                void handleCopy()
              }}
              onReset={handleReset}
            />
          ) : null}
        </section>
      </main>
      <Footer />
    </div>
  )
}
