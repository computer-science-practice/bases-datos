---
title: 'Tema 14. Seriabilidad y recuperabilidad'
description: Resumen del tema 14 de Bases de Datos para repasar.
sidebar:
  label: '14. Seriabilidad y recuperabilidad'
  order: 14
---

## Seriabilidad

- [[horario|Horario]]: el orden de las operaciones. [[horario-serial|Serial]]: una transacción detrás de otra.
- [[horario-seriable|Seriable]]: equivale a alguno serial.
- [[operaciones-en-conflicto|En conflicto]]: transacciones distintas, mismo grano y al menos una escribe.
- [[grafo-de-precedencias|Grafo de precedencias]]: flecha de la que va primero a la que va después.
- [[seriable-si-no-hay-ciclos|Sin ciclos, seriable]]. El [[orden-serial-equivalente|orden]] sale siguiendo las flechas.
- [[interferencias-y-ciclos|Las interferencias son ciclos]], menos la lectura no confirmada. El fantasma necesita contar la condición como un grano.

## Recuperabilidad

- [[horario-recuperable|Recuperable]]: nadie confirma antes que aquellos de quienes ha leído.
- [[horario-sin-cascada|Sin cascada]]: solo se leen datos confirmados. Evita los [[abortos-en-cascada|abortos en cascada]].
- [[horario-estricto|Estricto]]: tampoco se escribe encima de lo no confirmado.
- [[relacion-entre-horarios|Estricto ⇒ sin cascada ⇒ recuperable]]. Seriable es otra pregunta.
