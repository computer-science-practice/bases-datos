---
title: 'Tema 16. Niveles de aislamiento y recuperación'
description: Resumen del tema 16 de Bases de Datos para repasar.
sidebar:
  label: '16. Niveles de aislamiento y recuperación'
  order: 16
---

## Aislamiento

- [[niveles-de-aislamiento|Cuatro niveles]]: `READ UNCOMMITTED`, `READ COMMITTED`, `REPEATABLE READ` y `SERIALIZABLE`. Cada uno evita una interferencia más.
- [[niveles-con-bloqueos|Con bloqueos]]: no se pide S, se suelta al leer, se guarda hasta el final, o se bloquea también la condición. X, siempre hasta el final.
- [[read-committed-y-la-actualizacion-perdida|Actualización perdida]]: posible con `READ COMMITTED`. `FOR UPDATE`, o calcular en el `UPDATE`.
- [[control-con-versiones|Versiones]]: quien lee no espera a quien escribe.
- [[niveles-en-postgresql|En PostgreSQL]], `REPEATABLE READ` es una foto: sin fantasmas.
- [[escrituras-cruzadas|Escritura cruzada]]: cada una cambia una fila distinta y juntas rompen una regla. En PostgreSQL, de los niveles, solo `SERIALIZABLE` la evita.
- Con el error `40001`, [[reintentar-la-transaccion|repetir la transacción]].

## Recuperación

- [[tipos-de-fallo|Fallos]]: de transacción, del sistema (se pierde la memoria) y del disco.
- [[diario|Diario]]: cada cambio, con el valor de antes y el de después. Se escribe [[escribir-antes-en-el-diario|antes que los datos]].
- [[punto-de-control|Punto de control]]: lleva al disco lo que hay en memoria.
- [[deshacer-y-rehacer|Al arrancar]]: rehacer lo confirmado después del punto de control y deshacer lo no confirmado.
- Disco perdido: [[copia-mas-diario|copia y diario]], en otro sitio. También para volver [[recuperar-un-momento|a un momento dado]].
