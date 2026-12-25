---
title: 'Topic 8. Joining tables'
description: Summary of Databases topic 8 for revision.
sidebar:
  label: '8. Joining tables'
  order: 8
---

## Joining

- [[join-on|JOIN … ON]]: the pairs that meet the condition. No partner, no row.
- [[alias-de-tabla|Alias]]: `runner c`, and the columns as `c.name`.
- [[join-de-varias-tablas|Several tables]]: with n tables, n − 1 conditions.
- [[join-antiguo|With commas and WHERE]]: the same, but without a condition the product comes out.
- [[using-y-natural|NATURAL JOIN]]: best avoided.
- [[self-join|With itself]]: two aliases, and `<` so as not to repeat pairs.

## Without a partner

- [[left-join|LEFT JOIN]]: keeps the left, with nulls.
- [[filas-sin-pareja|What is missing]]: `LEFT JOIN … WHERE key IS NULL`.
- [[on-o-where|ON]] decides who is a partner; `WHERE` removes rows afterwards.

## Joining and grouping

- [[join-y-group-by|First join and then group]], by the key.
- [[contar-con-left-join|To get the 0]]: `LEFT JOIN` and `count(column on the right)`.
- [[filas-multiplicadas|Beware of sums]]: each row is repeated for each partner.
