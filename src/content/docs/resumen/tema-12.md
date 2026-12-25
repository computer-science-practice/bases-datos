---
title: 'Tema 12. ¿Restricción, disparador o procedimiento?'
description: Resumen del tema 12 de Bases de Datos para repasar.
sidebar:
  label: '12. ¿Restricción, disparador o procedimiento?'
  order: 12
---

## Dónde va una regla

- [[regla-de-negocio|Regla de negocio]]: si tiene que cumplirse siempre, en la base de datos.
- [[declarar-o-programar|Declarar]] antes que programar: es más corto, sin fallos, y revisa lo que ya había.

## Lo que se declara

- [[limites-de-un-check|CHECK]]: una sola fila, tal como queda. Ni otras filas ni el valor de antes.
- [[aserciones|Aserciones]]: están en el estándar, pero no en los SGBD más usados.
- "No puede haber dos": [[unique-de-varias-columnas|UNIQUE de varias columnas]] o [[indice-unico-parcial|índice único parcial]].
- [[columna-generada|Columna generada]]: se calcula con su misma fila.
- Con otras filas: [[vista-antes-que-dato-derivado|consulta o vista]] antes que guardarlo.

## Lo que se programa

- [[cuando-un-disparador|Disparador]]: tiene que pasar siempre y no se puede declarar.
- [[cuando-un-procedimiento|Procedimiento]]: una operación que alguien pide. No impone nada.
- [[elegir-el-mecanismo|Para elegir]]: tipo, `CHECK`, `UNIQUE`, clave ajena, columna generada, vista, disparador, procedimiento.
- [[combinar-mecanismos|Se combinan]]: el procedimiento da comodidad; lo demás, garantía.
