---
title: 'Tema 5. Crear tablas y cambiar datos'
description: Resumen del tema 5 de Bases de Datos para repasar.
sidebar:
  label: '5. Crear tablas y cambiar datos'
  order: 5
---

## Crear tablas

- [[escribir-sql|Al escribir]]: textos entre comillas simples, punto decimal y fechas `'2026-03-08'`.
- [[crear-tabla|CREATE TABLE]]: nombre, columnas con su [[tipos-de-datos|tipo]] y reglas. Dinero, en `numeric`.
- [[not-null-y-default|NOT NULL]]: obligatorio. `DEFAULT`: valor si no se da ninguno.
- [[primary-key-y-unique|PRIMARY KEY]]: una, sin nulos. `UNIQUE`: las demás claves. De varias columnas, al final.
- [[restriccion-check|CHECK]]: condición en cada fila. Con un nulo, deja pasar.
- [[foreign-key-en-sql|REFERENCES]]: clave foránea. [[on-delete|ON DELETE]]: sin nada, rechaza; `CASCADE`, `SET NULL`, `SET DEFAULT`.

## Cambiar datos

- [[insert|INSERT INTO … VALUES]]: lo que no se nombra recibe el valor por defecto o un nulo.
- [[columna-identidad|GENERATED ALWAYS AS IDENTITY]]: el número lo pone el SGBD.
- [[update-de-filas|UPDATE … SET … WHERE]] y [[delete-de-filas|DELETE FROM … WHERE]]. Sin `WHERE`, toda la tabla.
- [[error-de-restriccion|Si algo falla]], la instrucción entera no hace nada.

## Cambiar tablas

- [[alter-table|ALTER TABLE]]: añadir o quitar columnas y reglas. Las filas que hay tienen que cumplirlas.
- [[drop-table|DROP TABLE]]: borra la tabla; `DELETE` solo la vacía.
- Se crean primero las que no apuntan a nadie, y se borran al revés.
