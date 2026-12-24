---
title: tryton-l10n-mx
order: 6
repo: NXSCore/tryton-l10n-mx
category: {es: Tryton, en: Tryton}
status: {es: En desarrollo, en: In progress}
summary:
  es: Facturación electrónica de México (CFDI 4.0) para Tryton 8.2.
  en: Mexican electronic invoicing (CFDI 4.0) for Tryton 8.2.
stack: Python, Tryton 8.2
license: GPL-3.0-or-later
features:
  - {es: "Genera y sella el XML del CFDI 4.0 al contabilizar la factura.", en: "Builds and signs the CFDI 4.0 XML when the invoice is posted."}
  - {es: "Incluye los catálogos del SAT y los actualiza desde el Anexo 20.", en: "Ships the SAT catalogs and updates them from the official source."}
  - {es: "Valida régimen, uso de CFDI, código postal y claves antes de timbrar.", en: "Checks tax regime, CFDI use, postal code and codes before stamping."}
  - {es: "Notas de crédito relacionadas con la factura original.", en: "Credit notes linked to the original invoice."}
  - {es: "Por ahora timbra con un PAC simulado, sin validez fiscal. Falta conectar un PAC real.", en: "For now it stamps with a simulated provider, with no legal validity. A real provider (PAC) is still to be connected."}
install_note: {es: "Clona el repositorio y sigue los pasos del README:", en: "Clone the repository and follow the steps in the README:"}
install: git clone https://github.com/NXSCore/tryton-l10n-mx
---
