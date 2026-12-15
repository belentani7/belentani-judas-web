# BELENTANI_OS // JUDAS-CORE — Arquivo Vivo (`belentani-judas-web`)

> **Português (Canônico):** Edição estática consolidada (_Single-Page Creative OS_) de **JUDAS ERA OMEGA CORE**, reunindo dez secções narrativas navegáveis, gemas interativas, portal **Three.js** (`#diamonds-canvas`) e o capítulo documental `lore/arquivo-vivo.html`.
>
> **Español:** Archivo vivo de una sola página (`index.html` ≈ 136 KB + `lore/arquivo-vivo.html`) de **Pedro Marcos Santos Belentani (`BELENTANI` · `2938680 Records DK`)**.

## Mapa de Secções (`10/10`)

```mermaid
flowchart LR
  Boot["#boot-screen · Inicialização"] --> Hub["index.html · 10 Secções"]
  Hub --> S1["home · artist · music · judas"]
  Hub --> S2["portal · gallery · ailab"]
  Hub --> S3["challenges · contact · studio"]
  Hub --> Lore["lore/arquivo-vivo.html · Cânone Documental"]
```

## Execução e Verificação Rápida (PowerShell 5.1)

```powershell
# 1. Servir localmente sem build
python -m http.server 8080

# 2. Verificar as 10 secções e o arquivo de lore
(Select-String -Path .\index.html -Pattern '<section').Count
Test-Path .\lore\arquivo-vivo.html
```

## Notas de Arquitetura

- **Degradação Progressiva:** O texto editorial, a estrutura semântica e o capítulo `lore/arquivo-vivo.html` permanecem legíveis sem rede; animações GSAP, síntese Tone.js e o canvas `#diamonds-canvas` são ativados quando os recursos gráficos estão disponíveis.
- **Contacto Canónico:** [belentani7studio@proton.com](mailto:belentani7studio@proton.com) · GitHub [@belentani7](https://github.com/belentani7)


## 🌌 Módulo Integrado BELENTANI MAX+ (Tutor IA, Voz Humana y Terminal Win)
- **Tutor IA Adaptativo**: Asistencia pedagógica y técnica integrada.
- **Voz Humana de Artista**: Síntesis de voz con perfil Belentani (andrógino sutil, close-mic, -14 LUFS).
- **Terminal Windows 11 Simulada**: Interfaz de comandos interactiva integrada.
