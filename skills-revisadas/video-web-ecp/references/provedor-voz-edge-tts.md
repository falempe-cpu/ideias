# Anexo B: provedor de voz PT-BR (`scripts/tts-providers/edge-tts.sh`)

Script movido literalmente do SKILL.md original. Leia na etapa 2.1, ao copiar o provedor de voz para o projeto.

## Anexo B: provedor de voz PT-BR (`scripts/tts-providers/edge-tts.sh`)

```bash
# Provedor edge-tts com padrão em português do Brasil.
# Vozes: edge-tts --list-voices | grep pt-BR
#   pt-BR-AntonioNeural   (masculina)
#   pt-BR-FranciscaNeural (feminina)
#   pt-BR-ThalitaMultilingualNeural (feminina, multilíngue)

tts_check() {
  command -v edge-tts >/dev/null || { echo "✗ edge-tts não encontrado" >&2; return 1; }
}

tts_install_help() {
  cat <<'EOF' >&2
Instale o edge-tts (gratuito, sem chave, precisa de internet):
  brew install pipx && pipx ensurepath && pipx install edge-tts
Depois feche e abra o Terminal.
EOF
}

tts_synthesize() {
  local text="$1" out="$2" voice="${3:-pt-BR-AntonioNeural}"
  edge-tts --text "$text" --voice "$voice" --rate "+0%" --write-media "$out" >/dev/null 2>&1
}
```

Ritmo mais lento para aula: trocar `--rate "+0%"` por `--rate "-8%"`.
O edge-tts é uma ferramenta não oficial que usa as vozes da Microsoft; se parar
de funcionar, usar a voz do Mac como alternativa.
