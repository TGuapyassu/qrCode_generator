import { describe, expect, it } from 'vitest'
import { generateQrCode, QR_IMAGE_SIZE } from './generateQrCode.ts'

function pngDimensions(dataUrl: string): { width: number; height: number } {
  const base64 = dataUrl.slice(dataUrl.indexOf(',') + 1)
  const binary = atob(base64)
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0))
  const view = new DataView(bytes.buffer)

  return {
    width: view.getUint32(16),
    height: view.getUint32(20),
  }
}

describe('generateQrCode', () => {
  it('gera um PNG de pelo menos 1024 pixels para um texto curto', async () => {
    const dataUrl = await generateQrCode('https://exemplo.com')

    expect(dataUrl.startsWith('data:image/png;base64,')).toBe(true)

    const { width, height } = pngDimensions(dataUrl)
    expect(width).toBeGreaterThanOrEqual(QR_IMAGE_SIZE)
    expect(height).toBeGreaterThanOrEqual(QR_IMAGE_SIZE)
    expect(width).toBe(height)
  })

  it('informa quando o conteúdo excede a capacidade de um QR Code', async () => {
    const oversized = 'a'.repeat(5000)

    await expect(generateQrCode(oversized)).rejects.toThrow(
      'O conteúdo é longo demais para um QR Code. Reduza o texto e tente novamente.',
    )
  })
})
