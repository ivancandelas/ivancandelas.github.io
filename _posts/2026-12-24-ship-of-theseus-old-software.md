---
title: El barco de Teseo y el software viejo
title_en: The ship of Theseus and old software
topic: {es: Filosofía, en: Philosophy}
summary: {es: "Si cambias todas las piezas de un programa, ¿sigue siendo el mismo?", en: "If you replace every part of a program, is it still the same one?"}
---
<div lang="es" markdown="1">
Plutarco cuenta que los atenienses conservaron el barco de Teseo durante siglos. Cuando una tabla se pudría, la cambiaban por otra. Los filósofos lo usaban como ejemplo para discutir: unos decían que seguía siendo el mismo barco y otros que ya no.

Hobbes complicó el problema: si alguien hubiera guardado las tablas viejas y armado con ellas otro barco, ¿cuál de los dos sería el de Teseo?

## El mismo problema, en código

Un programa que vive muchos años pasa por lo mismo. Cambia el compilador, cambian las bibliotecas y cambia el sistema donde corre. Al final puede quedar poco del código original, y aun así la gente lo llama por el mismo nombre.

[rhide]({{ '/projects/rhide/' | relative_url }}) es un caso. El depurador ahora usa el gdb del sistema, el texto es UTF-8 y se compila para 64 bits. Los menús, los atajos y la forma de trabajar son los de RHIDE 1.5.

## Qué se conserva

Una respuesta posible es que la identidad de una herramienta está en lo que permite hacer y en cómo se usa, más que en sus piezas. Si quien la conocía se sienta y sus manos todavía saben qué hacer, algo importante sobrevivió.

La respuesta tiene consecuencias prácticas. Ayuda a decidir qué se puede reescribir sin miedo y qué hay que cuidar aunque parezca un detalle. Una biblioteca interna se cambia y nadie lo nota. Un atajo de teclado que cambia de lugar lo notan todos.

También recuerda algo sobre el crédito: aunque se cambien todas las tablas, alguien diseñó el barco.
</div>
<div lang="en" markdown="1">
Plutarch writes that the Athenians preserved the ship of Theseus for centuries. When a plank rotted, they replaced it. Philosophers used it as an example to argue over: some said it was still the same ship, others that it was not.

Hobbes made the problem harder: if someone had kept the old planks and built another ship with them, which of the two would be the ship of Theseus?

## The same problem, in code

A program that lives for many years goes through the same thing. The compiler changes, the libraries change, and so does the system it runs on. In the end little of the original code may be left, and people still call it by the same name.

[rhide]({{ '/projects/rhide/' | relative_url }}) is one case. The debugger now uses the system's gdb, text is UTF-8, and it builds for 64 bits. The menus, the shortcuts and the way of working are those of RHIDE 1.5.

## What is preserved

One possible answer is that a tool's identity lies in what it lets you do and how you use it, more than in its parts. If someone who knew it sits down and their hands still know what to do, something important survived.

That answer has practical consequences. It helps decide what can be rewritten without fear, and what needs care even if it looks like a detail. An internal library can be replaced and nobody notices. Everybody notices when a keyboard shortcut moves.

It is also a reminder about credit: even if every plank is replaced, someone designed the ship.
</div>
