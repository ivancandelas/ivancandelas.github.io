---
title: lares
order: 3
repo: ivancandelas/lares
category: {es: Servidor propio, en: Self-hosted}
summary:
  es: Un ERP para la casa, en tu propio servidor. Sabe qué se te vence.
  en: A self-hosted ERP for the home. Knows what is about to expire.
stack: Python, Django
license: AGPL-3.0
platform: {es: "Proxmox, Debian/Ubuntu o Docker", en: "Proxmox, Debian/Ubuntu or Docker. Interface in Spanish."}
releases: true
image:
  es: /assets/lares.png
  alt_es: Lista de documentos de lares con sus fechas de vencimiento y datos de ejemplo
  alt_en: Document list in lares with expiry dates and sample data
features:
  - {es: "Relaciona bienes, documentos, dinero y personas.", en: "Connects belongings, documents, money and people."}
  - {es: "Avisa por etapas antes de cada vencimiento.", en: "Sends staged reminders before each due date."}
  - {es: "Detecta lo que falta, como un auto sin póliza.", en: "Detects what is missing, such as a car without insurance."}
  - {es: "Bandeja de entrada con Paperless-ngx, IMAP y carpeta vigilada.", en: "Inbox fed by Paperless-ngx, IMAP and a watched folder."}
  - {es: "Calendario ICS, contactos vCard, API y exportación total.", en: "ICS calendar, vCard contacts, API and full export."}
install_note: {es: "En un Debian o Ubuntu limpio. Lee el script antes de ejecutarlo:", en: "On a clean Debian or Ubuntu. Read the script before running it:"}
install: curl -fsSL https://raw.githubusercontent.com/ivancandelas/lares/main/deploy/native/install.sh | bash
---
