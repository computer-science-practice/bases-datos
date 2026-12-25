---
title: 'Tema 19. Más allá del modelo relacional'
description: Resumen del tema 19 de Bases de Datos para repasar.
sidebar:
  label: '19. Más allá del modelo relacional'
  order: 19
---

## Relacional ampliado

- [[limites-del-modelo-relacional|Le cuestan]] los datos de forma variable, los muchos niveles y lo que no cabe en un servidor.
- [[modelo-objeto-relacional|Objeto-relacional]]: tablas con listas, tipos propios y documentos.
- [[json-en-una-columna|jsonb]] para lo secundario y cambiante; lo importante, en columnas.
- [[consultas-recursivas|WITH RECURSIVE]]: seguir una relación hasta donde llegue.
- [[datos-temporales|Temporales]]: desde cuándo y hasta cuándo. [[datos-geograficos|Geográficos]]: puntos, líneas y zonas.

## Análisis

- [[oltp-y-olap|OLTP]], el día a día; **OLAP**, el análisis.
- [[almacen-de-datos|Almacén de datos]]: aparte, en estrella, con hechos y dimensiones. A menudo [[guardar-por-columnas|por columnas]].

## NoSQL y distribución

- [[familias-nosql|Cuatro familias]]: clave-valor, documentos, columnas anchas y grafos.
- El [[esquema-al-escribir-o-al-leer|esquema]] lo supone el programa al leer.
- [[duplicar-para-leer-rapido|Datos repetidos]] para leer de una vez.
- [[base-de-datos-distribuida|Replicar]] son copias; **fragmentar**, repartir filas.
- [[teorema-cap|CAP]]: con la red cortada, consistencia o disponibilidad. [[consistencia-final|Consistencia final]]: las copias acaban iguales.
- [[elegir-la-base-de-datos|Para elegir]]: empieza por una relacional y cambia por un motivo medido.
