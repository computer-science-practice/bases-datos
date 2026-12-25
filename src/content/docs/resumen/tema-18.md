---
title: 'Tema 18. JDBC: parámetros, inyección SQL, errores y transacciones'
description: Resumen del tema 18 de Bases de Datos para repasar.
sidebar:
  label: '18. JDBC: parámetros, inyección SQL, errores y transacciones'
  order: 18
---

## Parámetros

- [[inyeccion-sql|Inyección SQL]]: un dato pegado en el texto se convierte en parte de la instrucción.
- [[prepared-statement|PreparedStatement]]: un `?` por dato, sin comillas, numerados desde 1. [[por-que-evita-la-inyeccion|Evita la inyección]].
- [[lo-que-no-puede-ser-parametro|Tablas y columnas]] no pueden ser `?`: lista de valores permitidos.
- [[parametros-nulos|Nulos]]: `setNull`. En un `WHERE`, `IS NULL`.
- [[llamar-a-un-procedimiento|Procedimientos]]: `CALL apunta(?, ?, ?)`.

## Errores

- [[sqlexception|SQLException]]: `getSQLState()` para el programa y el mensaje para el registro.
- [[codigos-de-error|Códigos]]: `23505` repetido, `23503` clave foránea, `23514` `CHECK`, `40001` y `40P01` repetir.
- Nada de `catch` vacíos ni de [[no-tragarse-los-errores|enseñar el mensaje del SGBD]].

## Transacciones

- [[autocommit-en-jdbc|setAutoCommit(false)]], y después `commit()` o `rollback()`.
- [[patron-de-transaccion|Patrón]]: confirmar al final, deshacer en el `catch`, y la misma conexión.
- [[reintentar-en-java|Repetir]] con un máximo de intentos.
- [[minimo-privilegio|Mínimo privilegio]] para el usuario de la aplicación.
