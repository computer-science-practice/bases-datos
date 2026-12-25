---
title: 'Topic 16. Isolation levels and recovery'
description: Summary of Databases topic 16 for revision.
sidebar:
  label: '16. Isolation levels and recovery'
  order: 16
---

## Isolation

- [[niveles-de-aislamiento|Four levels]]: `READ UNCOMMITTED`, `READ COMMITTED`, `REPEATABLE READ` and `SERIALIZABLE`. Each avoids one more interference.
- [[niveles-con-bloqueos|With locks]]: S is not asked for, is released on reading, is kept until the end, or the condition is locked too. X, always until the end.
- [[read-committed-y-la-actualizacion-perdida|Lost update]]: possible with `READ COMMITTED`. `FOR UPDATE`, or calculate in the `UPDATE`.
- [[control-con-versiones|Versions]]: whoever reads does not wait for whoever writes.
- [[niveles-en-postgresql|In PostgreSQL]], `REPEATABLE READ` is a snapshot: no phantoms.
- [[escrituras-cruzadas|Write skew]]: each changes a different row and together they break a rule. In PostgreSQL, of the levels, only `SERIALIZABLE` avoids it.
- With error `40001`, [[reintentar-la-transaccion|repeat the transaction]].

## Recovery

- [[tipos-de-fallo|Failures]]: of a transaction, of the system (the memory is lost) and of the disk.
- [[diario|Log]]: each change, with the value before and the value after. It is written [[escribir-antes-en-el-diario|before the data]].
- [[punto-de-control|Checkpoint]]: takes to the disk what is in memory.
- [[deshacer-y-rehacer|On starting]]: redo what was committed after the checkpoint and undo what was not committed.
- Disk lost: [[copia-mas-diario|backup and log]], somewhere else. Also to return [[recuperar-un-momento|to a given moment]].
