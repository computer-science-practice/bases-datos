---
title: 'Topic 6. Querying one table'
description: Summary of Databases topic 6 for revision.
sidebar:
  label: '6. Querying one table'
  order: 6
---

## Asking

- [[select-from-where|SELECT columns FROM table WHERE condition]]: `SELECT` chooses columns and `WHERE`, rows.
- [[distinct|DISTINCT]]: removes repeated rows; SQL does not do it on its own.
- [[orden-de-las-partes|It is done in this order]]: `FROM`, `WHERE`, `SELECT`, `DISTINCT`, `ORDER BY`, `LIMIT`.

## Conditions

- [[operadores-de-comparacion|Comparing]]: `=`, `<>`, `<`, `>`, `<=`, `>=`, `BETWEEN` (ends included) and `IN`.
- [[precedencia-and-or|AND comes before OR]]: use brackets.
- [[like|LIKE]]: `%` is any piece and `_`, one letter.
- [[is-null|IS NULL]], never `= NULL`.
- [[logica-de-tres-valores|Three values]]: comparing with a null gives "unknown", and `WHERE` only lets through what is true.

## Presenting

- [[order-by|ORDER BY]]: from smallest to largest; `DESC`, the other way round. Without it, there is no order.
- [[limit|LIMIT]]: the first rows; always with `ORDER BY`.
- [[expresiones-y-alias|Calculations with AS]]: the alias works in `ORDER BY`, not in `WHERE`. `7 / 2` gives 3.
- [[funciones-de-sql|Functions]]: `round`, `upper`, `length`, `extract`, `coalesce`…
- [[case|CASE]]: the first `WHEN` that is met.
