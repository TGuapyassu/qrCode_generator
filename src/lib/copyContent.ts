function copyWithCommand(text: string): boolean {
  const field = document.createElement('textarea')
  field.value = text
  field.setAttribute('readonly', '')
  field.style.position = 'fixed'
  field.style.top = '0'
  field.style.left = '0'
  field.style.opacity = '0'
  document.body.append(field)
  field.focus()
  field.select()
  field.setSelectionRange(0, field.value.length)

  try {
    return document.execCommand('copy')
  } finally {
    field.remove()
  }
}

export async function copyContent(text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    if (!copyWithCommand(text)) {
      throw new Error('copy failed')
    }
  }
}
