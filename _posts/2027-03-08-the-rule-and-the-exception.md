---
title: La regla y la excepción
title_en: The rule and the exception
topic: {es: Procesos de negocios, en: Business processes}
summary: {es: "Un proceso diseñado para el caso más raro estorba en todos los demás.", en: "A process designed for the rarest case gets in the way of all the others."}
---
<div lang="es" markdown="1">
Al describir un proceso, la conversación se va pronto a los casos raros. "¿Y si el cliente paga con dos tarjetas y devuelve la mitad?" Son preguntas válidas. El problema es dejar que definan el diseño.

Si cada excepción agrega un campo o una autorización, el pedido más común termina pasando por todos los controles pensados para el más extraño.

## Contar antes de diseñar

Lo primero es saber cuántas veces ocurre. La memoria no sirve para esto, porque los casos difíciles se recuerdan mejor que los normales. Los registros del último año dan una respuesta más confiable.

Con el número se puede decidir:

- **Ocurre seguido.** Entonces es una variante normal, y el sistema debe manejarla bien.
- **Ocurre poco y cuesta poco.** Se resuelve a mano. Basta con que alguien tenga permiso de hacerlo y deje una nota.
- **Ocurre poco y cuesta mucho.** Aquí conviene un control, aunque casi nunca se active. Conviene que detecte el caso y lo aparte, sin frenar a los demás.

## Una salida con registro

Un sistema sin salida para lo imprevisto no evita las excepciones. Las esconde. La gente captura un producto que no es, usa un cliente genérico o lo resuelve por mensaje, y nadie se entera.

Es mejor una salida oficial: alguien con nombre la autoriza, escribe el motivo y queda registrada. Así el trabajo sigue y se puede revisar después.

## Lo que enseñan

Cada cierto tiempo vale la pena leer esos motivos juntos. Si uno se repite, la excepción ya es una regla que nadie ha escrito. Si todos vienen del mismo cliente o del mismo producto, el problema puede estar ahí y no en el proceso.
</div>
<div lang="en" markdown="1">
When people describe a process, the conversation soon turns to the rare cases. "What if the customer pays with two cards and returns half?" These are valid questions. The problem is letting them define the design.

If every exception adds a field or an approval, the most ordinary order ends up going through all the controls meant for the strangest one.

## Count before designing

The first thing is to know how often it happens. Memory is no good for this, because difficult cases are remembered better than normal ones. Last year's records give a more reliable answer.

With the number you can decide:

- **It happens often.** Then it is a normal variant, and the system should handle it well.
- **It is rare and costs little.** Handle it by hand. It is enough for someone to have permission to do so and leave a note.
- **It is rare and costs a lot.** Here a control is worth having, even if it is almost never triggered. It should detect the case and set it aside without slowing down the rest.

## An exit that leaves a record

A system with no way out for the unexpected does not prevent exceptions. It hides them. People enter the wrong product, use a generic customer or settle it by message, and nobody finds out.

An official exit is better: a named person authorizes it, writes down the reason, and it is recorded. The work continues and can be reviewed later.

## What they teach

Every so often it is worth reading those reasons together. If one keeps coming back, the exception is already a rule that nobody has written down. If they all come from the same customer or the same product, the problem may be there and not in the process.
</div>
