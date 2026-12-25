---
title: 'Tema 15. Bloqueos e interbloqueos'
description: Resumen del tema 15 de Bases de Datos para repasar.
sidebar:
  label: '15. Bloqueos e interbloqueos'
  order: 15
---

## Bloqueos

- [[bloqueo|Bloqueo]] o reserva: marca sobre un grano mientras se usa.
- [[bloqueos-s-y-x|S]] para leer, lo comparten varias. **X** para escribir, solo una.
- [[compatibilidad-de-bloqueos|Compatibles]] solo S con S. Si no, se espera.
- [[bloqueo-en-dos-fases|Dos fases]]: quien suelta uno ya no pide más. Garantiza horarios seriables.
- [[dos-fases-estricto|Dos fases estricto]]: se sueltan todos al final. Horarios seriables y estrictos.

## Interbloqueos

- [[interbloqueo|Interbloqueo]]: cada una espera a la otra. Es un ciclo en el [[grafo-de-esperas|grafo de esperas]].
- Se aborta a una [[victima-de-un-interbloqueo|víctima]], que tiene que repetir.
- [[conversion-peligrosa|Leer con S y luego escribir]] es el caso más corriente. Se evita con [[leer-para-actualizar|RU]], en SQL `FOR UPDATE`.
- [[bloquear-la-fila-comun|Para la última plaza]]: bloquear antes la fila de la carrera.
- [[evitar-interbloqueos|Evitarlos]]: mismo orden, leer para actualizar, transacciones cortas y repetir.

## Tamaño

- [[granularidad-de-los-bloqueos|Granularidad]]: fila, molesta a pocos; tabla, para a todos.
