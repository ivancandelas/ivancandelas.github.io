---
title: Markwright
order: 4
repo: ivancandelas/Markwright
category: {es: Documentos, en: Documents}
summary:
  es: Lector y editor local de Markdown, con exportación a PDF.
  en: Local Markdown reader and editor with PDF export.
stack: Python, Flask
license: MIT
image:
  es: /assets/markwright.png
  alt_es: Markwright mostrando un documento de ejemplo con un diagrama y una tabla
  alt_en: Markwright showing a sample document with a diagram and a table
features:
  - {es: "Lee Markdown y reStructuredText de una carpeta o de un repositorio git.", en: "Reads Markdown and reStructuredText from a folder or a git repository."}
  - {es: "Editor con vista previa en vivo y recuperación de borradores.", en: "Editor with live preview and draft recovery."}
  - {es: "PDF con portada, índice, encabezados y configuraciones guardadas.", en: "PDF with cover page, contents, headers and saved presets."}
  - {es: "Diagramas Mermaid y resaltado de código.", en: "Mermaid diagrams and code highlighting."}
  - {es: "21 temas y un modo de lectura sin distracciones.", en: "21 themes and a distraction-free reading mode."}
install: |
  git clone https://github.com/ivancandelas/Markwright
  cd Markwright
  uv venv
  uv pip install -r requirements.txt
  .venv/bin/python app.py /ruta/a/documentos
---
