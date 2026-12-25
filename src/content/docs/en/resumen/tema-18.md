---
title: 'Topic 18. JDBC: parameters, SQL injection, errors and transactions'
description: Summary of Databases topic 18 for revision.
sidebar:
  label: '18. JDBC: parameters, SQL injection, errors and transactions'
  order: 18
---

## Parameters

- [[inyeccion-sql|SQL injection]]: data pasted into the string becomes part of the statement.
- [[prepared-statement|PreparedStatement]]: one `?` per piece of data, without quotes, numbered from 1. [[por-que-evita-la-inyeccion|It avoids injection]].
- [[lo-que-no-puede-ser-parametro|Tables and columns]] cannot be `?`: list of allowed values.
- [[parametros-nulos|Nulls]]: `setNull`. In a `WHERE`, `IS NULL`.
- [[llamar-a-un-procedimiento|Procedures]]: `CALL sign_up(?, ?, ?)`.

## Errors

- [[sqlexception|SQLException]]: `getSQLState()` for the program and the message for the log.
- [[codigos-de-error|Codes]]: `23505` repeated, `23503` foreign key, `23514` `CHECK`, `40001` and `40P01` repeat.
- No empty `catch`es and no [[no-tragarse-los-errores|showing the DBMS's message]].

## Transactions

- [[autocommit-en-jdbc|setAutoCommit(false)]], and then `commit()` or `rollback()`.
- [[patron-de-transaccion|Pattern]]: commit at the end, undo in the `catch`, and the same connection.
- [[reintentar-en-java|Repeat]] with a maximum number of attempts.
- [[minimo-privilegio|Least privilege]] for the application's user.
