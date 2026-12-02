import { expect, test } from 'claude-code/testing'
import type { TestBody } from 'claude-code/testing'

const PEDIDO = 'Quero organizar a arquitetura inteira de um jogo de estratégia novo'

const base = (on: Parameters<TestBody>[1], resposta: string) => {
  const entrou: { context?: readonly string[] }[] = []
  on('agent.register', (_, e) => ({ value: { agent: `roteador-de-modelos:${e.name}` } }))
  on('command.register', () => ({ value: { command: 'roteador' } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('session.model', () => ({ value: 'claude-opus-5-5' }))
  on('ui.status', () => ({ value: undefined }))
  on('model.complete', () => ({
    value: { isAnswered: true, text: resposta, usage: { input_tokens: 1, output_tokens: 1, cache_read_input_tokens: 0, cache_creation_input_tokens: 0 }, model: 'haiku' },
  }))
  on('prompt.submit', (_, e) => {
    entrou.push({ context: e.context })

    return { text: e.text, context: e.context }
  })

  return entrou
}

test('pedido muito complexo manda planejar no Fable e executar em Opus e Sonnet', async ($, on) => {
  const entrou = base(on, 'muito-complexa')
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  await $.prompt.submit({ text: PEDIDO, wait: false, origin: { kind: 'composer' } })

  const nota = entrou[0]?.context?.[0] ?? ''
  expect(nota).toContain('roteador-de-modelos:planejador')
  expect(nota).toContain('roteador-de-modelos:executor-opus')
  expect(nota).toContain('roteador-de-modelos:executor-sonnet')
})

test('pedido simples vai para o Sonnet, sem planejador', async ($, on) => {
  const entrou = base(on, 'simples')
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  await $.prompt.submit({ text: 'Renomeia a variável total para soma no arquivo', wait: false, origin: { kind: 'composer' } })

  const nota = entrou[0]?.context?.[0] ?? ''
  expect(nota).toContain('roteador-de-modelos:executor-sonnet')
  expect(nota.includes('planejador')).toBe(false)
})

test('resposta curta passa sem classificação', async ($, on) => {
  const entrou = base(on, 'simples')
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  await $.prompt.submit({ text: 'sim, continua', wait: false, origin: { kind: 'composer' } })

  expect(entrou[0]?.context).toBe(undefined)
})
