import { describe, expect, it } from 'vitest'
import { EMPTY_CONTENT_MESSAGE, validateContent } from './validateContent.ts'

describe('validateContent', () => {
  it('recusa texto vazio e texto só com espaços', () => {
    expect(validateContent('')).toEqual({ ok: false, error: EMPTY_CONTENT_MESSAGE })
    expect(validateContent('   \n\t  ')).toEqual({ ok: false, error: EMPTY_CONTENT_MESSAGE })
  })

  it('aceita URL, e-mail, telefone e texto comum, removendo espaços das pontas', () => {
    expect(validateContent('  https://exemplo.com/caminho  ')).toEqual({
      ok: true,
      content: 'https://exemplo.com/caminho',
    })
    expect(validateContent('http://exemplo.com')).toEqual({
      ok: true,
      content: 'http://exemplo.com',
    })
    expect(validateContent('contato@exemplo.com')).toEqual({
      ok: true,
      content: 'contato@exemplo.com',
    })
    expect(validateContent('+55 11 99999-0000')).toEqual({
      ok: true,
      content: '+55 11 99999-0000',
    })
    expect(validateContent('Olá, mundo')).toEqual({
      ok: true,
      content: 'Olá, mundo',
    })
  })
})
