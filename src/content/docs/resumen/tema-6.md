---
title: 'Tema 6. Consultar una tabla'
description: Resumen del tema 6 de Bases de Datos para repasar.
sidebar:
  label: '6. Consultar una tabla'
  order: 6
---

## Preguntar

- [[select-from-where|SELECT columnas FROM tabla WHERE condición]]: `SELECT` elige columnas y `WHERE`, filas.
- [[distinct|DISTINCT]]: quita filas repetidas; SQL no lo hace solo.
- [[orden-de-las-partes|Se hace en este orden]]: `FROM`, `WHERE`, `SELECT`, `DISTINCT`, `ORDER BY`, `LIMIT`.

## Condiciones

- [[operadores-de-comparacion|Comparar]]: `=`, `<>`, `<`, `>`, `<=`, `>=`, `BETWEEN` (con los extremos) e `IN`.
- [[precedencia-and-or|AND va antes que OR]]: pon paréntesis.
- [[like|LIKE]]: `%` es cualquier trozo y `_`, una letra.
- [[is-null|IS NULL]], nunca `= NULL`.
- [[logica-de-tres-valores|Tres valores]]: comparar con un nulo da "desconocido", y `WHERE` solo deja pasar lo verdadero.

## Presentar

- [[order-by|ORDER BY]]: de menor a mayor; `DESC`, al revés. Sin él, no hay orden.
- [[limit|LIMIT]]: las primeras filas; siempre con `ORDER BY`.
- [[expresiones-y-alias|Cálculos con AS]]: el alias vale en `ORDER BY`, no en `WHERE`. `7 / 2` da 3.
- [[funciones-de-sql|Funciones]]: `round`, `upper`, `length`, `extract`, `coalesce`…
- [[case|CASE]]: el primer `WHEN` que se cumple.
