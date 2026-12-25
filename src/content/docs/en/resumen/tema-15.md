---
title: 'Topic 15. Locks and deadlocks'
description: Summary of Databases topic 15 for revision.
sidebar:
  label: '15. Locks and deadlocks'
  order: 15
---

## Locks

- [[bloqueo|Lock]]: mark on a granule while it is used.
- [[bloqueos-s-y-x|S]] for reading, several share it. **X** for writing, only one.
- [[compatibilidad-de-bloqueos|Compatible]] only S with S. Otherwise, you wait.
- [[bloqueo-en-dos-fases|Two phases]]: whoever releases one asks for no more. It guarantees serialisable schedules.
- [[dos-fases-estricto|Strict two-phase]]: they are all released at the end. Serialisable and strict schedules.

## Deadlocks

- [[interbloqueo|Deadlock]]: each waits for the other. It is a cycle in the [[grafo-de-esperas|wait-for graph]].
- A [[victima-de-un-interbloqueo|victim]] is aborted, and has to repeat.
- [[conversion-peligrosa|Reading with S and then writing]] is the most common case. It is avoided with [[leer-para-actualizar|RU]], in SQL `FOR UPDATE`.
- [[bloquear-la-fila-comun|For the last place]]: lock the row of the race first.
- [[evitar-interbloqueos|Avoiding them]]: same order, read for update, short transactions and repeating.

## Size

- [[granularidad-de-los-bloqueos|Granularity]]: row, it disturbs few; table, it stops everyone.
