---
title: 'Tema 8. Combinar tablas'
description: Resumen del tema 8 de Bases de Datos para repasar.
sidebar:
  label: '8. Combinar tablas'
  order: 8
---

## Juntar

- [[join-on|JOIN … ON]]: las parejas que cumplen la condición. Sin pareja, no sale.
- [[alias-de-tabla|Alias]]: `corredor c`, y las columnas como `c.nombre`.
- [[join-de-varias-tablas|Varias tablas]]: con n tablas, n − 1 condiciones.
- [[join-antiguo|Con comas y WHERE]]: lo mismo, pero sin condición sale el producto.
- [[using-y-natural|NATURAL JOIN]]: mejor evitarlo.
- [[self-join|Consigo misma]]: dos alias, y `<` para no repetir parejas.

## Sin pareja

- [[left-join|LEFT JOIN]]: conserva la izquierda, con nulos.
- [[filas-sin-pareja|Lo que falta]]: `LEFT JOIN … WHERE clave IS NULL`.
- [[on-o-where|ON]] decide quién es pareja; `WHERE` quita filas después.

## Juntar y agrupar

- [[join-y-group-by|Primero se junta y después se agrupa]], por la clave.
- [[contar-con-left-join|Para que salga el 0]]: `LEFT JOIN` y `count(columna de la derecha)`.
- [[filas-multiplicadas|Cuidado con las sumas]]: cada fila se repite por cada pareja.
