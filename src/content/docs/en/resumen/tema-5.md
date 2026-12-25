---
title: 'Topic 5. Creating tables and changing data'
description: Summary of Databases topic 5 for revision.
sidebar:
  label: '5. Creating tables and changing data'
  order: 5
---

## Creating tables

- [[escribir-sql|When writing]]: texts in single quotes, decimal point and dates `'2026-03-08'`.
- [[crear-tabla|CREATE TABLE]]: name, columns with their [[tipos-de-datos|type]] and rules. Money, in `numeric`.
- [[not-null-y-default|NOT NULL]]: mandatory. `DEFAULT`: value if none is given.
- [[primary-key-y-unique|PRIMARY KEY]]: one, without nulls. `UNIQUE`: the other keys. With several columns, at the end.
- [[restriccion-check|CHECK]]: condition on each row. With a null, it lets it through.
- [[foreign-key-en-sql|REFERENCES]]: foreign key. [[on-delete|ON DELETE]]: with nothing, it rejects; `CASCADE`, `SET NULL`, `SET DEFAULT`.

## Changing data

- [[insert|INSERT INTO … VALUES]]: what is not named receives the default value or a null.
- [[columna-identidad|GENERATED ALWAYS AS IDENTITY]]: the DBMS sets the number.
- [[update-de-filas|UPDATE … SET … WHERE]] and [[delete-de-filas|DELETE FROM … WHERE]]. Without `WHERE`, the whole table.
- [[error-de-restriccion|If something fails]], the whole statement does nothing.

## Changing tables

- [[alter-table|ALTER TABLE]]: adding or removing columns and rules. The existing rows must meet them.
- [[drop-table|DROP TABLE]]: deletes the table; `DELETE` only empties it.
- The ones that point to nobody are created first, and they are deleted the other way round.
