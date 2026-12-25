---
title: 'Topic 3. Relational algebra: sets, selection and projection'
description: Summary of Databases topic 3 for revision.
sidebar:
  label: '3. Relational algebra: sets, selection and projection'
  order: 3
---

## Choosing rows and columns

- [[algebra-relacional|Relational algebra]]: operations that take relations and give another relation.
- [[seleccion|Selection]], `σ[condition](R)`: chooses rows. The columns do not change.
- [[condiciones-de-seleccion|Conditions]]: =, ≠, <, >, ≤, ≥, joined with ∧, ∨ and ¬. They are checked tuple by tuple.
- [[proyeccion|Projection]], `π[attributes](R)`: chooses columns and [[proyeccion-quita-repetidas|removes repeated rows]].
- [[encadenar-operaciones|Chaining]]: it is read from the inside out. Do not project away a column the condition needs.
- [[equivalencias-de-seleccion|Two selections in a row]] are the same as one with ∧.

## Two relations

- [[relaciones-compatibles|Compatible]]: same number of attributes and compatible domains.
- [[union-interseccion-diferencia|Union]] ∪, **intersection** ∩ and **difference** −. Only difference depends on the order.
- [[diferencia-para-lo-que-falta|"None"]] is solved with difference: all of them except the ones that do.
- [[producto-de-relaciones|Product]], ×: every pair. r · s tuples and the sum of the attributes.
- [[renombrar|Renaming]], ρ: changes names, not data.

## To check

- [[tamano-de-un-resultado|Sizes]]: σ and π, at most r; ∪, at most r + s; ∩, at most the smaller one; ×, exactly r · s.
- [[operaciones-basicas|Basic]]: σ, π, ∪, − and ×, plus ρ. R ∩ S = R − (R − S).
- [[otras-notaciones|Another notation]]: R(condition) is selection and R[attributes], projection.
