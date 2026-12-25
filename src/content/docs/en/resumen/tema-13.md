---
title: 'Topic 13. Transactions and interference'
description: Summary of Databases topic 13 for revision.
sidebar:
  label: '13. Transactions and interference'
  order: 13
---

## Transactions

- [[transaccion|Transaction]]: several statements, all or nothing.
- [[commit-y-rollback|BEGIN, COMMIT and ROLLBACK]]: start, commit and undo.
- Without `BEGIN`, [[una-instruccion-es-una-transaccion|each statement is a transaction]].
- In PostgreSQL, [[error-dentro-de-una-transaccion|an error]] cancels the whole transaction.
- [[propiedades-acid|ACID]]: atomicity, consistency, isolation and durability.
- [[transacciones-cortas|Short]], but with everything that goes together.

## Interference

- [[concurrencia|At once]]: they go faster, but can interfere if they touch the same data.
- [[actualizacion-perdida|Lost update]]: both read and both write over it.
- [[lectura-no-confirmada|Dirty read]]: something uncommitted is read and later undone.
- [[lectura-no-repetible|Non-repeatable read]]: the same data, read twice, changes.
- [[analisis-inconsistente|Inconsistent analysis]]: several pieces of data, some from before and others from after.
- [[fantasma|Phantom]]: the same condition gives more or fewer rows.
