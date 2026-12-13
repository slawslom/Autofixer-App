# Zasoby wizualne

`autofixer-logo.svg` jest oryginalnym poziomym znakiem pobranym 2026-12-13 z https://pl.autofixer.com/logo/light.svg. `src/ui/components/BrandLogo.tsx` odwzorowuje ścieżki, kolory i viewBox tego pliku za pomocą react-native-svg; aplikacja nie pobiera logo z sieci.

`car-astra.png` i `car-golf.png` powstały 2026-12-13 przez wbudowane narzędzie imagegen w trybie edycji. Są ilustracjami demonstracyjnymi, nie zdjęciami katalogowymi. Zachowano przezroczystość i dołączono obie ilustracje do aplikacji. Referencje: `car-blue.png` i `car-sand.png`, stworzone wcześniej przez `scripts/create-illustrations.ps1`.

## Prompty

### Astra

Use case: precise-object-edit. Asset type: local PNG car illustration for an existing Polish mobile garage app. Edit target: supplied blue car PNG. Replace the generic sedan with a recognizable 2019 Opel Astra K five-door hatchback in the same blue palette. Preserve the clean restrained vector-like illustration style, dark windows, subtle shading, silver wheels and exact side-profile facing right. Both entire wheels and entire car must fit inside the canvas, centered horizontally, with very little transparent padding, wide landscape composition around 2.5:1. Body must have the Astra's sloping hatch roof and short rear overhang. No scene, no lettering, no badges or text, no watermark. Genuine transparent background. This should remain a light, polished small mobile UI asset, not a photograph.

### Golf

Use case: precise-object-edit. Asset type: local PNG car illustration for an existing Polish mobile garage app. Edit target: supplied sand car PNG. Replace the generic sedan with a recognizable 2021 Volkswagen Golf 8 five-door hatchback in the same muted warm sand beige palette. Preserve the clean restrained vector-like illustration style, dark windows, subtle shading, silver wheels and exact side-profile facing right. Give it the Golf's upright rear hatch, compact length, distinct straight high roofline and short rear overhang so it clearly differs from an Opel Astra K. Both entire wheels and entire car must fit inside canvas, centered horizontally, with very little transparent padding, wide landscape composition around 2.5:1. No scene, no lettering, no badges or text, no watermark. Genuine transparent background. Light polished mobile UI asset, not a photograph.
