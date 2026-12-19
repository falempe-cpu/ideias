# Anexo A: temas da ECP

Arquivos dos temas `ecp-institucional` e `ecp-noturno`, movidos literalmente do SKILL.md original. Leia na primeira vez que for usar um tema da ECP numa máquina, para criar as pastas em `$WVP/themes/`.

## Anexo A: temas da ECP

### `themes/ecp-institucional/tokens.css`

```css
/* Tema ECP institucional: azul-marinho e dourado, Arial (padrão TCE-ES).
   Cores aproximadas; substituir pelos códigos oficiais se disponíveis. */
:root {
  --shell:        #0b1a33;
  --surface:      #ffffff;
  --surface-2:    #f3f5f9;
  --surface-3:    #e2e7f0;
  --text:         #0b1f3f;
  --text-2:       #233756;
  --text-mute:    #5b6b84;
  --text-faint:   #9aa6b8;
  --rule:         #d5dbe5;
  --accent:       #b8902b;
  --accent-soft:  rgba(184, 144, 43, 0.12);
  --accent-glow:  rgba(184, 144, 43, 0.35);

  --font-display-cn: "Arial", "Helvetica Neue", sans-serif;
  --font-display-en: "Arial", "Helvetica Neue", sans-serif;
  --font-body:       "Arial", "Helvetica Neue", sans-serif;
  --font-mono:       "SF Mono", "Menlo", ui-monospace, monospace;
  --font-features:   "tnum";

  --dur-base:       450ms;
  --dur-slow:       750ms;
  --dur-cinematic:  1100ms;

  --r-card:        6px;
  --r-stage:       0;
  --rule-w:        2px;
  --rule-style:    solid;
  --hero-num-font:    var(--font-display-en);
  --hero-num-style:   normal;
  --hero-num-weight:  700;
  --hero-num-track:   -0.02em;
  --stage-pad-x:   120px;
  --stage-pad-y:   90px;
  --card-shadow:
    0 1px 2px rgba(11, 31, 63, 0.06),
    0 18px 44px rgba(11, 31, 63, 0.10);
  --shadow-stage:
    0 60px 160px rgba(0, 0, 0, 0.50),
    0 0 0 1px rgba(0, 0, 0, 0.06);

  /* assinatura: filete dourado de 4px na base do palco */
  --surface-pattern:
    linear-gradient(0deg, #b8902b 0%, #b8902b 4px, transparent 4px, transparent 100%);
  --surface-pattern-size: 100% 100%;
  --surface-pattern-blend: normal;
  --surface-pattern-opacity: 1;
}
```

### `themes/ecp-institucional/theme.json`

```json
{
  "id": "ecp-institucional",
  "name": "ECP Institucional",
  "nameZh": "ECP Institucional",
  "description": "Fundo branco, texto azul-marinho, destaque dourado, Arial. Filete dourado na base do palco. Sóbrio e claro, padrão TCE-ES.",
  "descriptionZh": "Fundo branco, texto azul-marinho, destaque dourado, Arial. Filete dourado na base do palco.",
  "mood": ["light", "institutional", "calm", "clear", "trustworthy"],
  "bestFor": ["cursos da ECP", "explicação de normas", "aulas EAD", "comunicados institucionais"],
  "preview": { "shell": "#0b1a33", "surface": "#ffffff", "text": "#0b1f3f", "accent": "#b8902b" }
}
```

### `themes/ecp-noturno/tokens.css`

```css
/* Tema ECP noturno: fundo azul-marinho, texto claro, dourado como destaque. */
:root {
  --shell:        #050c19;
  --surface:      #0b1a33;
  --surface-2:    #12264a;
  --surface-3:    #1b335e;
  --text:         #f4f1e8;
  --text-2:       #d9dde6;
  --text-mute:    #9aa8c0;
  --text-faint:   #63728d;
  --rule:         #2a4170;
  --accent:       #d4ac4a;
  --accent-soft:  rgba(212, 172, 74, 0.14);
  --accent-glow:  rgba(212, 172, 74, 0.40);

  --font-display-cn: "Arial", "Helvetica Neue", sans-serif;
  --font-display-en: "Arial", "Helvetica Neue", sans-serif;
  --font-body:       "Arial", "Helvetica Neue", sans-serif;
  --font-mono:       "SF Mono", "Menlo", ui-monospace, monospace;
  --font-features:   "tnum";

  --dur-base:       550ms;
  --dur-slow:       900ms;
  --dur-cinematic:  1400ms;

  --r-card:        6px;
  --r-stage:       0;
  --rule-w:        1px;
  --rule-style:    solid;
  --hero-num-font:    var(--font-display-en);
  --hero-num-style:   normal;
  --hero-num-weight:  700;
  --hero-num-track:   -0.02em;
  --stage-pad-x:   130px;
  --stage-pad-y:   96px;
  --card-shadow:   inset 0 0 0 1px var(--rule);
  --shadow-stage:  0 60px 160px rgba(0, 0, 0, 0.60);

  --surface-vignette: radial-gradient(ellipse at center, transparent 55%, rgba(0, 0, 0, 0.35) 100%);
}
```

### `themes/ecp-noturno/theme.json`

```json
{
  "id": "ecp-noturno",
  "name": "ECP Noturno",
  "nameZh": "ECP Noturno",
  "description": "Fundo azul-marinho profundo, texto claro, dourado como destaque, Arial. Ritmo lento e solene, vinheta suave.",
  "descriptionZh": "Fundo azul-marinho profundo, texto claro, dourado como destaque, Arial.",
  "mood": ["dark", "institutional", "solemn", "cinematic"],
  "bestFor": ["aberturas de evento", "divulgação de cursos", "vídeos curtos institucionais"],
  "preview": { "shell": "#050c19", "surface": "#0b1a33", "text": "#f4f1e8", "accent": "#d4ac4a" }
}
```

Se `--surface-vignette` não tiver efeito na versão do motor, remover a linha;
o tema continua válido.
