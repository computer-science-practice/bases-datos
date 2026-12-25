---
title: 'Topic 14. Serialisability and recoverability'
description: Summary of Databases topic 14 for revision.
sidebar:
  label: '14. Serialisability and recoverability'
  order: 14
---

## Serialisability

- [[horario|Schedule]]: the order of the operations. [[horario-serial|Serial]]: one transaction after another.
- [[horario-seriable|Serialisable]]: equivalent to some serial one.
- [[operaciones-en-conflicto|In conflict]]: different transactions, same granule and at least one writes.
- [[grafo-de-precedencias|Precedence graph]]: arrow from the one that goes first to the one that goes after.
- [[seriable-si-no-hay-ciclos|Without cycles, serialisable]]. The [[orden-serial-equivalente|order]] comes from following the arrows.
- [[interferencias-y-ciclos|Interference is a cycle]], except for the dirty read. The phantom needs the condition to be counted as a granule.

## Recoverability

- [[horario-recuperable|Recoverable]]: nobody commits before those from whom they have read.
- [[horario-sin-cascada|Cascadeless]]: only committed data is read. It avoids [[abortos-en-cascada|cascading aborts]].
- [[horario-estricto|Strict]]: nothing is written over uncommitted data either.
- [[relacion-entre-horarios|Strict ⇒ cascadeless ⇒ recoverable]]. Serialisable is another question.
