---
title: rhide
order: 2
repo: ivancandelas/rhide
category: {es: Desarrollo, en: Development}
summary:
  es: El IDE estilo Turbo C++ de 2003, compilando y depurando otra vez en Linux de 64 bits.
  en: The Turbo C++ style IDE from 2003, building and debugging again on 64-bit Linux.
stack: C++, Turbo Vision, GDB/MI
license: GPL-2.0
platform: {es: "Linux x86_64 (probado en Ubuntu 24.04)", en: "Linux x86_64 (tested on Ubuntu 24.04)"}
credit: {es: "Versión no oficial de RHIDE 1.5. Autor original: Robert Höhne.", en: "Unofficial fork of RHIDE 1.5. Original author: Robert Höhne."}
image:
  es: /assets/rhide.png
  alt_es: rhide con un archivo de C++ abierto y el menú Run desplegado
  alt_en: rhide with a C++ file open and the Run menu expanded
features:
  - {es: "El depurador integrado funciona de nuevo, con el gdb del sistema.", en: "The integrated debugger works again, using the system's gdb."}
  - {es: "UTF-8 en marcos, teclado y archivos.", en: "UTF-8 in frames, keyboard and files."}
  - {es: "Entiende los mensajes de las versiones actuales de GCC y aplica sus correcciones sugeridas.", en: "Understands messages from current GCC versions and applies their suggested fixes."}
  - {es: "Proyectos en texto, que se pueden comparar y combinar.", en: "Project files are text, so they can be compared and merged."}
  - {es: "Exporta compile_commands.json para clangd.", en: "Exports compile_commands.json for clangd."}
install_note: {es: "Se compila desde el código:", en: "Build it from source:"}
install: |
  sudo apt install g++ make git gettext gdb libncurses-dev libgpm-dev \
                   libpcre2-dev libbz2-dev zlib1g-dev texinfo
  git clone https://github.com/ivancandelas/rhide
  cd rhide
  ./build-linux.sh
  ./build-linux.sh install
---
