---
title: 'Topic 17. JDBC: connecting and querying'
description: Summary of Databases topic 17 for revision.
sidebar:
  label: '17. JDBC: connecting and querying'
  order: 17
---

## Pieces

- [[jdbc|JDBC]]: Java's interfaces for databases. Each DBMS's [[controlador-jdbc|driver]] implements them.
- [[url-de-conexion|URL]]: `jdbc:postgresql://server:port/database`. [[claves-fuera-del-codigo|The password]], outside the code.
- `Connection`, `Statement` and `ResultSet`.

## Use

- [[execute-query|executeQuery]] to query: it returns rows. [[execute-update|executeUpdate]] to change: it returns how many.
- [[recorrer-un-resultset|while (rows.next())]]: it starts before the first row.
- [[leer-columnas|Columns]] by name or by position from 1. Money, with `getBigDecimal`.
- [[nulos-en-jdbc|Nulls]]: `getInt` gives 0. Use `getObject` with `Integer`, or `wasNull()`.

## Good habits

- [[cerrar-los-recursos|try with resources]]: it closes by itself.
- [[reserva-de-conexiones|Connection pool]] in applications with many requests.
- [[trabajo-en-el-servidor|Filter and count in SQL]], and no queries inside a loop.
