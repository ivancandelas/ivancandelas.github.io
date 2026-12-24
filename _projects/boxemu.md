---
title: BoxEmu
order: 1
repo: ivancandelas/BoxEmu
category: {es: Escritorio Linux, en: Linux desktop}
summary:
  es: QEMU/KVM, Docker, Podman y VirtualBox en una sola ventana.
  en: QEMU/KVM, Docker, Podman and VirtualBox in one window.
stack: Python, PySide6, libvirt
license: GPL-3.0
platform: {es: "Linux x86_64 (.deb y AppImage)", en: "Linux x86_64 (.deb and AppImage)"}
releases: true
image:
  es: /assets/boxemu-es.png
  en: /assets/boxemu-en.png
  alt_es: Ventana de BoxEmu con máquinas virtuales y contenedores en una lista
  alt_en: BoxEmu window with virtual machines and containers in one list
features:
  - {es: "Máquinas y contenedores en la misma lista, agrupados por proyecto de Compose.", en: "Machines and containers in the same list, grouped by Compose project."}
  - {es: "Descarga imágenes oficiales de Debian, Ubuntu o Fedora y crea la máquina lista para usar.", en: "Downloads official Debian, Ubuntu or Fedora images and creates a machine ready to use."}
  - {es: "Importa máquinas de VirtualBox y VMware, y exporta a .ova.", en: "Imports machines from VirtualBox and VMware, and exports to .ova."}
  - {es: "Revisa tu equipo y te dice qué falta y cómo resolverlo.", en: "Checks your computer and tells you what is missing and how to fix it."}
  - {es: "Lo que eliminas va a una papelera y se puede recuperar.", en: "What you delete goes to a trash and can be recovered."}
install_note: {es: "Descarga el paquete .deb desde las versiones publicadas (Ubuntu 24.04 o posterior, Debian 13):", en: "Download the .deb package from the releases (Ubuntu 24.04 or later, Debian 13):"}
install: sudo apt install ./boxemu_*_amd64.deb
---
