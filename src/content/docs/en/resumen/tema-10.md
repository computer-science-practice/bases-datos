---
title: 'Topic 10. Stored procedures'
description: Summary of Databases topic 10 for revision.
sidebar:
  label: '10. Stored procedures'
  order: 10
---

## Writing one

- [[procedimiento-almacenado|Stored procedure]]: program kept in the database; it is called with `CALL`.
- [[crear-un-procedimiento|Parts]]: name, parameters, `LANGUAGE plpgsql`, and the body between `BEGIN` and `END`.
- [[parametros-de-un-procedimiento|Parameters]] with a prefix, `p_race`, so as not to confuse them with columns.
- [[variables-y-select-into|Variables]] in `DECLARE`; `SELECT … INTO` stores a row. `FOUND` says whether there was one.
- [[funcion-almacenada|Function]]: calculates and returns with `RETURN`; it is used in a `SELECT`.

## Controlling

- [[condicionales-en-plpgsql|IF … THEN … ELSIF … ELSE … END IF]].
- [[raise-exception|RAISE EXCEPTION]]: stops and undoes what was done.
- [[capturar-errores|EXCEPTION WHEN]]: catches an error. Only those you know how to fix.
- [[bucles-en-plpgsql|FOR r IN query LOOP]]: row by row. [[instruccion-o-bucle|A single statement is better]] if possible.
- [[ventajas-de-los-procedimientos|In favour]]: a single version and fewer trips. Against: they tie you to the DBMS.
