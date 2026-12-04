# Licencias de recursos

## Arte y marca (originales de Onset Online)

| Recurso | Origen |
|---|---|
| `public/art/*-key.svg`, `*-scene.svg`, `*-emblem.svg` | Generados por `scripts/generate-art.ts` (código propio, formas procedurales con semilla fija). Arte conceptual original; no contiene sprites, capturas, logotipos ni recursos de los juegos originales. |
| `public/brand/*`, `public/favicon.svg` | Isotipo y logotipo originales de Onset Online. |
| `public/og/*.png`, iconos PNG | Renderizados por `scripts/generate-og.ts` a partir del arte y la marca anteriores. |

Todo el arte se rotula en el sitio como **"Arte conceptual"** y no se presenta como captura de juego.

## Tipografías

| Fuente | Licencia | Paquete |
|---|---|---|
| Chakra Petch (Cadson Demak) | SIL Open Font License 1.1 | `@fontsource/chakra-petch` |
| Inter (Rasmus Andersson) | SIL Open Font License 1.1 | `@fontsource-variable/inter` |

Autoalojadas; no se cargan desde Google Fonts.

## Iconos

[Lucide](https://lucide.dev) (`@lucide/astro`) — licencia ISC.

## Marcas de terceros

*Zombies Ate My Neighbors*, *Bomberman 64*, *Biker Mice from Mars*, *Plants vs. Zombies* y *GoldenEye 007* son marcas de sus respectivos propietarios (Konami, PopCap Games/Electronic Arts, Nintendo y otros). Se mencionan solo con fines descriptivos. Onset Online no está afiliado ni respaldado por ellos y no distribuye ROMs, BIOS ni archivos de los juegos originales.

## Capturas reales

Por ahora no se publican capturas de los juegos modificados. Cuando se añadan (campo `art.screenshots`), deben ser propias, del juego modificado y sin material que no se pueda redistribuir.
