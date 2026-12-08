export type ValidationResult =
  | { ok: true; content: string }
  | { ok: false; error: string }

export const EMPTY_CONTENT_MESSAGE = 'Informe um link ou texto para gerar o QR Code.'

export function validateContent(value: string): ValidationResult {
  const content = value.trim()

  if (content.length === 0) {
    return { ok: false, error: EMPTY_CONTENT_MESSAGE }
  }

  return { ok: true, content }
}
