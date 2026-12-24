---
title: tryton-l10n-mx
order: 6
repo: NXSCore/tryton-l10n-mx
category: {es: Tryton, en: Tryton}
status: {es: En desarrollo, en: In progress}
summary:
  es: Facturación (CFDI 4.0) y contabilidad electrónica de México para Tryton 8.2.
  en: Mexican electronic invoicing (CFDI 4.0) and electronic accounting for Tryton 8.2.
stack: Python, Tryton 8.2
license: GPL-3.0-or-later
features:
  - {es: "Genera y sella el XML del CFDI 4.0 al contabilizar la factura.", en: "Builds and signs the CFDI 4.0 XML when the invoice is posted."}
  - {es: "Incluye los catálogos del SAT y los actualiza desde el Anexo 20.", en: "Ships the SAT catalogs and updates them from the official source."}
  - {es: "Valida régimen, uso de CFDI, código postal y claves antes de timbrar.", en: "Checks tax regime, CFDI use, postal code and codes before stamping."}
  - {es: "Timbra, cancela y consulta el estatus con Finkok, sin perder ni duplicar timbres.", en: "Stamps, cancels and checks status through Finkok, without losing or duplicating stamps."}
  - {es: "Factura a público en general y a extranjeros, con notas de crédito relacionadas.", en: "Invoices the general public and foreign customers, with linked credit notes."}
  - {es: "PDF con código QR a partir del XML timbrado.", en: "PDF with QR code, built from the stamped XML."}
  - {es: "Guarda cifrados el certificado y las contraseñas.", en: "Stores the signing key and passwords encrypted."}
  - {es: "Prepara el complemento de pago 2.0 al cobrar facturas PPD y calcula parcialidades, saldos e impuestos.", en: "Prepares the payment complement 2.0 when PPD invoices are paid, working out installments, balances and taxes."}
  - {es: "Genera el catálogo de cuentas, la balanza, las pólizas y el auxiliar de cuentas que pide el SAT.", en: "Generates the chart of accounts, trial balance, journal entries and account ledger files required by the SAT."}
  - {es: "Plan de cuentas completo del SAT, con catálogo de IVA, ISR, IEPS e impuestos locales.", en: "Full SAT chart of accounts, with a catalog of VAT, income, excise and local taxes."}
  - {es: "Traspasa el IVA a cobrado o pagado con cada pago y da la base por tasa para la declaración.", en: "Moves VAT to collected or paid with each payment and reports the base by rate for the tax return."}
  - {es: "En desarrollo: probado con el ambiente de pruebas de Finkok; siguen los reportes contables.", en: "In progress: tested against the Finkok sandbox; accounting reports come next."}
install_note: {es: "Clona el repositorio y sigue los pasos del README:", en: "Clone the repository and follow the steps in the README:"}
install: git clone https://github.com/NXSCore/tryton-l10n-mx
---
