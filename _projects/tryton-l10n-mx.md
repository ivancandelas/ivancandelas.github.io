---
title: tryton-l10n-mx
order: 6
repo: NXSCore/tryton-l10n-mx
category: {es: Tryton, en: Tryton}
status: {es: En desarrollo, en: In progress}
summary:
  es: Facturación (CFDI 4.0), contabilidad electrónica y estados financieros de México para Tryton 8.2.
  en: Mexican electronic invoicing (CFDI 4.0), electronic accounting and financial statements for Tryton 8.2.
stack: Python, Tryton 8.2
license: GPL-3.0-or-later
image:
  es: /assets/tryton-mx-estados.jpg
  alt_es: Estado de situación financiera en el cliente web de Tryton
  alt_en: Statement of financial position in the Tryton web client
gallery:
  - {src: /assets/tryton-mx-factura.jpg, es: "Factura con sus datos del CFDI", en: "Invoice with its CFDI data"}
  - {src: /assets/tryton-mx-cfdi-pdf.png, es: "PDF del CFDI (documento de prueba)", en: "CFDI PDF (test document)"}
  - {src: /assets/tryton-mx-balanza.jpg, es: "Balanza de comprobación", en: "Trial balance"}
  - {src: /assets/tryton-mx-resultados-pdf.png, es: "Estado de resultado integral con comparativo", en: "Statement of comprehensive income with comparison"}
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
  - {es: "Plan de cuentas completo del SAT con numeración uniforme (102.01.000), y catálogo de IVA, ISR, IEPS e impuestos locales.", en: "Full SAT chart of accounts with uniform numbering (102.01.000), and a catalog of VAT, income, excise and local taxes."}
  - {es: "Traspasa el IVA a cobrado o pagado con cada pago y da la base por tasa para la declaración.", en: "Moves VAT to collected or paid with each payment and reports the base by rate for the tax return."}
  - {es: "Los cuatro estados financieros básicos y la balanza, en pantalla, PDF y Excel, con renglones que se pueden personalizar.", en: "The four basic financial statements and the trial balance, on screen, PDF and Excel, with customizable lines."}
  - {es: "Interfaz en español e inglés.", en: "Interface in Spanish and English."}
  - {es: "En desarrollo: el timbrado solo se ha probado con el ambiente de pruebas de Finkok.", en: "In progress: stamping has only been tested against the Finkok sandbox."}
install_note: {es: "Clona el repositorio y sigue los pasos del README:", en: "Clone the repository and follow the steps in the README:"}
install: git clone https://github.com/NXSCore/tryton-l10n-mx
---
