---
title: 'Topic 7. Grouping and summarising'
description: Summary of Databases topic 7 for revision.
sidebar:
  label: '7. Grouping and summarising'
  order: 7
---

## Functions

- [[funciones-de-agregacion|Aggregate]]: `count`, `sum`, `avg`, `min`, `max`. Many rows give one.
- [[count-y-sus-formas|count(*)]] counts rows; `count(x)`, those with no null; `count(DISTINCT x)`, different values.
- [[agregacion-y-nulos|Nulls are skipped]]. Without values, `count` gives 0 and the others, a null.

## Groups

- [[group-by|GROUP BY]]: one row for each different value.
- [[regla-del-group-by|In SELECT]], only grouped columns and functions.
- [[group-by-varias-columnas|Several columns]]: one group per combination. Nulls form their own group.
- [[having|HAVING]] chooses groups; [[where-o-having|WHERE]], rows.
- [[orden-con-grupos|Order]]: `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `SELECT`, `ORDER BY`, `LIMIT`.
- [[trampas-de-la-media|Beware]]: the average of averages is not the average, and `max(count(*))` is not valid.
