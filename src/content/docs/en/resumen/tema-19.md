---
title: 'Topic 19. Beyond the relational model'
description: Summary of Databases topic 19 for revision.
sidebar:
  label: '19. Beyond the relational model'
  order: 19
---

## Extended relational

- [[limites-del-modelo-relacional|It has trouble]] with data of variable shape, many levels and what does not fit in one server.
- [[modelo-objeto-relacional|Object-relational]]: tables with lists, types of your own and documents.
- [[json-en-una-columna|jsonb]] for what is secondary and changing; what matters, in columns.
- [[consultas-recursivas|WITH RECURSIVE]]: following a relationship as far as it goes.
- [[datos-temporales|Temporal]]: from when and until when. [[datos-geograficos|Geographic]]: points, lines and areas.

## Analysis

- [[oltp-y-olap|OLTP]], day to day; **OLAP**, analysis.
- [[almacen-de-datos|Data warehouse]]: separate, as a star, with facts and dimensions. Often [[guardar-por-columnas|by columns]].

## NoSQL and distribution

- [[familias-nosql|Four families]]: key-value, documents, wide columns and graphs.
- The [[esquema-al-escribir-o-al-leer|schema]] is assumed by the program when reading.
- [[duplicar-para-leer-rapido|Repeated data]] to read in one go.
- [[base-de-datos-distribuida|Replicating]] is copies; **sharding**, splitting up rows.
- [[teorema-cap|CAP]]: with the network cut, consistency or availability. [[consistencia-final|Eventual consistency]]: the copies end up the same.
- [[elegir-la-base-de-datos|To choose]]: start with a relational one and change for a measured reason.
