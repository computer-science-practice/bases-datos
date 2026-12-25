---
title: 'Topic 9. Subqueries, and from algebra to SQL'
description: Summary of Databases topic 9 for revision.
sidebar:
  label: '9. Subqueries, and from algebra to SQL'
  order: 9
---

## Subqueries

- [[subconsulta-escalar|Of one value]]: `price > (SELECT avg(price) …)`.
- [[in-con-subconsulta|IN]]: it is in the list. [[not-in-y-nulos|NOT IN]] gives nothing if the list has a null.
- [[any-y-all|ALL]]: with all of them; `ANY`: with some.
- [[exists|EXISTS]]: there is some row. `NOT EXISTS`: there is none.
- [[subconsulta-correlacionada|Correlated]]: it uses the outer row. It gives [[el-mejor-de-cada-grupo|the best of each group]].
- [[subconsulta-en-from|In FROM]], with an alias, or named beforehand: [[with|WITH]].

## Sets and "all"

- [[union-intersect-except|UNION, INTERSECT and EXCEPT]] remove repeats; `UNION ALL` does not.
- [[division-en-sql|Division]]: there is none that they are missing, or [[division-contando|count]] and compare with the total.
- [[del-algebra-a-sql|From algebra to SQL]]: π with `DISTINCT`, σ with `WHERE`, ⋈ with `JOIN … ON`.
- [[elegir-la-forma-de-la-consulta|Choosing]]: `JOIN` to show columns of both; `EXISTS` to check.
