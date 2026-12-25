---
title: 'Topic 12. Constraint, trigger or procedure?'
description: Summary of Databases topic 12 for revision.
sidebar:
  label: '12. Constraint, trigger or procedure?'
  order: 12
---

## Where a rule goes

- [[regla-de-negocio|Business rule]]: if it must always be met, in the database.
- [[declarar-o-programar|Declare]] rather than program: it is shorter, without mistakes, and checks what was already there.

## What is declared

- [[limites-de-un-check|CHECK]]: a single row, as it ends up. Neither other rows nor the previous value.
- [[aserciones|Assertions]]: they are in the standard, but not in the most widely used DBMSs.
- "There cannot be two": [[unique-de-varias-columnas|UNIQUE over several columns]] or [[indice-unico-parcial|partial unique index]].
- [[columna-generada|Generated column]]: calculated from its own row.
- From other rows: [[vista-antes-que-dato-derivado|query or view]] rather than saving it.

## What is programmed

- [[cuando-un-disparador|Trigger]]: it must always happen and cannot be declared.
- [[cuando-un-procedimiento|Procedure]]: an operation someone asks for. It imposes nothing.
- [[elegir-el-mecanismo|To choose]]: type, `CHECK`, `UNIQUE`, foreign key, generated column, view, trigger, procedure.
- [[combinar-mecanismos|They are combined]]: the procedure gives convenience; the rest, a guarantee.
