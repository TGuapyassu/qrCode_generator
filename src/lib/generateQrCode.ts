import { toDataURL } from 'qrcode'

export const QR_IMAGE_SIZE = 1024

const TOO_LONG_MESSAGE =
  'O conteúdo é longo demais para um QR Code. Reduza o texto e tente novamente.'
const GENERIC_MESSAGE = 'Não foi possível gerar o QR Code. Tente novamente.'

export async function generateQrCode(content: string): Promise<string> {
  try {
    return await toDataURL(content, {
      errorCorrectionLevel: 'M',
      type: 'image/png',
      width: QR_IMAGE_SIZE,
      margin: 4,
      color: {
        dark: '#000000ff',
        light: '#ffffffff',
      },
    })
  } catch (error) {
    if (error instanceof Error && error.message.includes('too big')) {
      throw new Error(TOO_LONG_MESSAGE)
    }

    throw new Error(GENERIC_MESSAGE)
  }
}
