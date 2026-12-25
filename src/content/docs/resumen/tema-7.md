---
title: 'Tema 7. Agrupar y resumir'
description: Resumen del tema 7 de Bases de Datos para repasar.
sidebar:
  label: '7. Agrupar y resumir'
  order: 7
---

## Funciones

- [[funciones-de-agregacion|De agregación]]: `count`, `sum`, `avg`, `min`, `max`. Muchas filas dan una.
- [[count-y-sus-formas|count(*)]] cuenta filas; `count(x)`, las que no tienen nulo; `count(DISTINCT x)`, valores distintos.
- [[agregacion-y-nulos|Los nulos se saltan]]. Sin valores, `count` da 0 y las demás, un nulo.

## Grupos

- [[group-by|GROUP BY]]: una fila por cada valor distinto.
- [[regla-del-group-by|En SELECT]], solo columnas agrupadas y funciones.
- [[group-by-varias-columnas|Varias columnas]]: un grupo por combinación. Los nulos forman su grupo.
- [[having|HAVING]] elige grupos; [[where-o-having|WHERE]], filas.
- [[orden-con-grupos|Orden]]: `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `SELECT`, `ORDER BY`, `LIMIT`.
- [[trampas-de-la-media|Cuidado]]: la media de medias no es la media, y `max(count(*))` no vale.
