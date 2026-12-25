---
title: 'Tema 13. Transacciones e interferencias'
description: Resumen del tema 13 de Bases de Datos para repasar.
sidebar:
  label: '13. Transacciones e interferencias'
  order: 13
---

## Transacciones

- [[transaccion|Transacción]]: varias instrucciones, todo o nada.
- [[commit-y-rollback|BEGIN, COMMIT y ROLLBACK]]: empezar, confirmar y deshacer.
- Sin `BEGIN`, [[una-instruccion-es-una-transaccion|cada instrucción es una transacción]].
- En PostgreSQL, [[error-dentro-de-una-transaccion|un error]] anula la transacción entera.
- [[propiedades-acid|ACID]]: atomicidad, consistencia, aislamiento y durabilidad.
- [[transacciones-cortas|Cortas]], pero con todo lo que va junto.

## Interferencias

- [[concurrencia|A la vez]]: van más rápido, pero pueden interferir si tocan los mismos datos.
- [[actualizacion-perdida|Actualización perdida]]: las dos leen y las dos escriben encima.
- [[lectura-no-confirmada|Lectura no confirmada]]: se lee algo sin confirmar que luego se deshace.
- [[lectura-no-repetible|Lectura no repetible]]: el mismo dato, leído dos veces, cambia.
- [[analisis-inconsistente|Análisis inconsistente]]: varios datos, unos de antes y otros de después.
- [[fantasma|Fantasma]]: la misma condición da más o menos filas.
