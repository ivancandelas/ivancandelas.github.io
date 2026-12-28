# ivancandelas.github.io

Sitio personal, hecho con Jekyll. GitHub Pages lo genera al hacer push a `master`.

## Agregar un proyecto

Crea `_projects/nombre.md`. El menú, las imágenes, la tabla de inicio y la página del proyecto salen de ese archivo.

```yaml
---
title: Nombre
order: 6
repo: ivancandelas/nombre
category: {es: Escritorio Linux, en: Linux desktop}
summary:
  es: Una línea.
  en: One line.
stack: Python
license: MIT
features:
  - {es: "Qué hace.", en: "What it does."}
# Opcionales: status ({es: En desarrollo, en: In progress}), platform, credit, releases: true, install, install_note
image:            # opcional
  es: /assets/nombre.png
  alt_es: Qué se ve.
  alt_en: What it shows.
---
```

- Los proyectos con la misma `category` se agrupan en el menú.
- El buscador aparece cuando hay más de siete proyectos.
- Entrecomilla los textos que lleven `:` o comas.
- El inicio muestra las primeras cinco imágenes, según `order`.
- Los intereses están en `_data/interests.yml`.

## Agregar un artículo

Crea `_posts/AAAA-MM-DD-nombre-corto.md`:

```markdown
---
title: Título
title_en: Title
topic: {es: Tecnología, en: Technology}
summary: {es: "Una línea.", en: "One line."}
---
<div lang="es" markdown="1">
Texto en español.
</div>
<div lang="en" markdown="1">
English text.
</div>
```

Un artículo con fecha futura no aparece hasta que el sitio se regenera ese día o después. `.github/workflows/publish-scheduled.yml` lo regenera cada lunes por la mañana, así que basta con usar la fecha de un lunes.
