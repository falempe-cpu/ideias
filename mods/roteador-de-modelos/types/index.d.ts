export type Nivel = 'simples' | 'complexa' | 'muito-complexa'

declare module 'claude-code' {
  interface PluginState {
    'roteador-de-modelos': { isOn: boolean; ultimo: Nivel | null }
  }
}
