# Datos del Mapa Legal del Cannabis · cannabisenpy

`data.json` es la **única fuente de verdad** que lee el sitio. Cada día el plugin de WordPress consulta este archivo y, si es válido, actualiza el mapa.

**Dirección que va en WordPress** (Ajustes → Mapa legal cannabis):
`https://raw.githubusercontent.com/TU_USUARIO/cannabisenpy-mapa-datos/main/data.json`

## Cómo actualizar
1. Abre `data.json` en GitHub → lápiz ✏️ (Edit) → cambia lo necesario → **Commit changes**.
   (O sube un `data.json` nuevo con *Add file → Upload files*.)
2. En unos minutos GitHub corre la validación (pestaña **Actions**): ✔ verde = el archivo está bien; ✖ rojo = hay un error y el detalle dice cuál.
3. El sitio lo toma solo en menos de 24 h, o al instante con "Guardar y actualizar ahora" en WordPress.

Si el archivo tiene un error, el sitio lo descarta y sigue mostrando la última versión buena.

## Qué significan los campos
- `niveles.general`: `A` uso adulto con reglas · `T` despenalizado/tolerado · `M` solo medicinal · `X` prohibido o sin marco · `V` varía o por confirmar
- `niveles.medicinal / adulto / tenencia / cultivo`: `S` sí, con reglas · `P` parcial o en desarrollo · `N` no · `V` depende / por confirmar
- `estado`: `verificado` · `en_revision` · `en_construccion`
- `revisado`: fecha de la última comprobación (AAAA-MM-DD). Pasados ~6 meses el mapa muestra "Pendiente de nueva revisión".
- `meta.actualizado`: fecha de esta versión del archivo.
