---
title: Diskalog
order: 7
repo: ivancandelas/diskalog
category: {es: Escritorio Linux, en: Linux desktop}
summary:
  es: Cataloga tus discos y consúltalos aunque estén desconectados.
  en: Catalog your disks and browse them while they are disconnected.
stack: Python, GTK 4, libadwaita, SQLite
license: GPL-2.0-or-later
platform: {es: "Linux x86_64 (AppImage y Flatpak)", en: "Linux x86_64 (AppImage and Flatpak)"}
credit: {es: "Basado en el GTKtalog original (1999–2005), de Mathieu Villegas e Yves Mettier. Escrito desde cero.", en: "Based on the original GTKtalog (1999–2005) by Mathieu Villegas and Yves Mettier. Written from scratch."}
releases: true
image:
  es: /assets/diskalog.png
  alt_es: Ventana de Diskalog con la lista de discos y el contenido de una carpeta de fotos
  alt_en: Diskalog window with the list of disks and the contents of a photo folder
features:
  - {es: "Cataloga memorias USB, discos externos, CD, DVD, carpetas y unidades de red.", en: "Catalogs USB drives, external disks, CDs, DVDs, folders and network drives."}
  - {es: "Busca por palabras, comodines o expresiones regulares en nombres, descripciones y detalles.", en: "Searches by words, wildcards or regular expressions in names, descriptions and details."}
  - {es: "Mira dentro de archivos zip, tar, 7z, rar, cab, deb, rpm e iso.", en: "Looks inside zip, tar, 7z, rar, cab, deb, rpm and iso files."}
  - {es: "Guarda detalles y miniaturas de fotos, videos y PDF, y detalles de la música.", en: "Keeps details and thumbnails of photos, video and PDF, and details of music."}
  - {es: "Encuentra duplicados entre discos, aunque ninguno esté conectado.", en: "Finds duplicates between disks, even if none of them is connected."}
  - {es: "Importa los catálogos del GTKtalog original y exporta a CSV y HTML.", en: "Imports the catalogs of the original GTKtalog and exports to CSV and HTML."}
  - {es: "Interfaz en español, inglés, francés, alemán, italiano y portugués de Brasil.", en: "Interface in English, Spanish, French, German, Italian and Brazilian Portuguese."}
install_note: {es: "Descarga el AppImage desde las versiones publicadas (distribuciones de 2024 o posteriores, glibc 2.39):", en: "Download the AppImage from the releases (distributions from 2024 or later, glibc 2.39):"}
install: |
  chmod +x Diskalog-*-x86_64.AppImage
  ./Diskalog-*-x86_64.AppImage
---
