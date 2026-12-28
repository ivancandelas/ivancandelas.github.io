---
title: La navaja de Ockham en el código
title_en: Ockham's razor in code
topic: {es: Filosofía, en: Philosophy}
summary: {es: "Preferir lo simple es una buena regla, si se entiende qué pide.", en: "Preferring the simple is a good rule, if you understand what it asks."}
---
<div lang="es" markdown="1">
A Guillermo de Ockham, fraile del siglo XIV, se le atribuye la idea de no multiplicar los entes sin necesidad. Entre dos explicaciones que dan cuenta de lo mismo, conviene quedarse con la que supone menos cosas.

La navaja no dice que lo simple sea verdadero. Dice por dónde empezar, y pide una razón para cada cosa que se agrega.

## Al buscar un error

Un reporte sale mal después de un cambio. Puede ser un defecto del procesador, un error del compilador o el cambio de ayer. Las tres explicaciones son posibles, y la última supone mucho menos. Por ahí se empieza.

Si la prueba la descarta, se pasa a la siguiente. La navaja ordena la búsqueda; las pruebas la resuelven.

## Al diseñar

En el código, los entes son las capas, las opciones y las abstracciones. Muchas se agregan por si acaso: una interfaz con una sola implementación, o una configuración que nadie va a cambiar. Cada una hay que leerla, probarla y mantenerla, aunque el caso que la justificaba nunca llegue.

La pregunta útil es qué necesidad concreta la exige hoy. Si no la hay, se puede agregar después, cuando se conozca mejor el problema.

## "Sin necesidad"

Esas dos palabras son las que más se olvidan. A veces la necesidad existe. Calcular impuestos es complicado porque las leyes lo son, y un programa que lo haga en diez líneas probablemente está mal.

Quitar esa complejidad no la elimina. La traslada a quien usa el programa, que tendrá que resolver a mano lo que el código ignoró. Una solución simple cubre el problema completo con pocas piezas. Una simplista cubre un problema más pequeño que el real.
</div>
<div lang="en" markdown="1">
William of Ockham, a fourteenth-century friar, is credited with the idea of not multiplying entities without necessity. Between two explanations that account for the same thing, keep the one that assumes less.

The razor does not say that the simple is true. It says where to start, and asks for a reason for each thing you add.

## When looking for a bug

A report comes out wrong after a change. It could be a flaw in the processor, a compiler bug or yesterday's change. All three are possible, and the last one assumes far less. That is where you start.

If a test rules it out, you move on to the next. The razor puts the search in order; the tests settle it.

## When designing

In code, the entities are layers, options and abstractions. Many are added just in case: an interface with a single implementation, or a setting nobody will ever change. Each one has to be read, tested and maintained, even if the case that justified it never arrives.

The useful question is what concrete need requires it today. If there is none, it can be added later, when the problem is better understood.

## "Without necessity"

Those two words are the ones most often forgotten. Sometimes the necessity exists. Calculating taxes is complicated because the laws are, and a program that does it in ten lines is probably wrong.

Removing that complexity does not eliminate it. It moves it to whoever uses the program, who will have to solve by hand what the code ignored. A simple solution covers the whole problem with few parts. A simplistic one covers a smaller problem than the real one.
</div>
