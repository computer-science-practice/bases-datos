---
title: 'Topic 4. Relational algebra: joins'
description: Summary of Databases topic 4 for revision.
sidebar:
  label: '4. Relational algebra: joins'
  order: 4
---

## Joining

- [[combinacion|Join]], R ⋈[condition] S: product plus selection.
- [[tuplas-sin-pareja|No partner, no row]]. A null never has a partner.
- [[tipos-de-condicion|Equijoin]]: only with =, foreign key with key.
- [[combinacion-natural|Natural]], R ⋈ S: equates all the attributes with the same name. [[peligro-de-la-natural|Beware]] of `name`; with no names in common it is a product.
- [[cadena-de-combinaciones|Several tables]]: two at a time, following the keys. Select early and project at the end.
- [[combinar-consigo-misma|With itself]]: one copy is renamed, and with < each pair comes out once.
- [[combinacion-externa|Outer]]: ⟕ keeps the left, ⟖ the right and ⟗ both, with nulls where the partner is missing.

## Division

- [[division|R ÷ S]]: those in R with **all** the tuples of S.
- [[division-con-operaciones-basicas|With basic operations]]: candidates minus those who fail in some.

## To check

- [[tamano-de-una-combinacion|Size]]: on a foreign key without nulls, as many come out as in the table that points.
- [[notacion-de-combinaciones|Another notation]]: R[A = B]S and `R * S`.
