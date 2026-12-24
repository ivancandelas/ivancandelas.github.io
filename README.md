# ivancandelas.github.io

Sitio personal, hecho con Jekyll. GitHub Pages lo genera al hacer push a `master`.

## Agregar un proyecto

Crea `_projects/nombre.md`. El menú, el diagrama, la tabla de inicio y la página del proyecto salen de ese archivo.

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
# Opcionales: platform, credit, releases: true, install, install_note, image
---
```

- Los proyectos con la misma `category` se agrupan en el menú.
- El buscador aparece cuando hay más de siete proyectos.
- Entrecomilla los textos que lleven `:` o comas.
