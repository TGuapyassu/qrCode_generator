export const QR_FILENAME = 'qrcode.png'

export function downloadQrCode(dataUrl: string, filename = QR_FILENAME): void {
  const link = document.createElement('a')
  link.href = dataUrl
  link.download = filename
  link.rel = 'noopener'
  document.body.append(link)
  link.click()
  link.remove()
}
