---
title: 'Tema 17. JDBC: conectar y consultar'
description: Resumen del tema 17 de Bases de Datos para repasar.
sidebar:
  label: '17. JDBC: conectar y consultar'
  order: 17
---

## Piezas

- [[jdbc|JDBC]]: las interfaces de Java para bases de datos. El [[controlador-jdbc|controlador]] de cada SGBD las implementa.
- [[url-de-conexion|URL]]: `jdbc:postgresql://servidor:puerto/base`. [[claves-fuera-del-codigo|La contraseña]], fuera del código.
- `Connection`, `Statement` y `ResultSet`.

## Uso

- [[execute-query|executeQuery]] para consultar: devuelve filas. [[execute-update|executeUpdate]] para cambiar: devuelve cuántas.
- [[recorrer-un-resultset|while (filas.next())]]: empieza antes de la primera fila.
- [[leer-columnas|Columnas]] por nombre o por posición desde 1. El dinero, con `getBigDecimal`.
- [[nulos-en-jdbc|Nulos]]: `getInt` da 0. Usa `getObject` con `Integer`, o `wasNull()`.

## Buenas costumbres

- [[cerrar-los-recursos|try con recursos]]: se cierra solo.
- [[reserva-de-conexiones|Grupo de conexiones]] en aplicaciones con muchas peticiones.
- [[trabajo-en-el-servidor|Filtrar y contar en SQL]], y nada de consultas dentro de un bucle.
