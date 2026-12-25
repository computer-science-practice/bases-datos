---
title: 'Tema 9. Subconsultas, y del álgebra a SQL'
description: Resumen del tema 9 de Bases de Datos para repasar.
sidebar:
  label: '9. Subconsultas, y del álgebra a SQL'
  order: 9
---

## Subconsultas

- [[subconsulta-escalar|De un valor]]: `precio > (SELECT avg(precio) …)`.
- [[in-con-subconsulta|IN]]: está en la lista. [[not-in-y-nulos|NOT IN]] no da nada si la lista tiene un nulo.
- [[any-y-all|ALL]]: con todos; `ANY`: con alguno.
- [[exists|EXISTS]]: hay alguna fila. `NOT EXISTS`: no hay ninguna.
- [[subconsulta-correlacionada|Correlacionada]]: usa la fila de fuera. Sirve para [[el-mejor-de-cada-grupo|el mejor de cada grupo]].
- [[subconsulta-en-from|En FROM]], con alias, o con nombre delante: [[with|WITH]].

## Conjuntos y "todos"

- [[union-intersect-except|UNION, INTERSECT y EXCEPT]] quitan repetidas; `UNION ALL`, no.
- [[division-en-sql|División]]: no existe ninguna que le falte, o [[division-contando|contar]] y comparar con el total.
- [[del-algebra-a-sql|Del álgebra a SQL]]: π con `DISTINCT`, σ con `WHERE`, ⋈ con `JOIN … ON`.
- [[elegir-la-forma-de-la-consulta|Elegir]]: `JOIN` para enseñar columnas de las dos; `EXISTS` para comprobar.
