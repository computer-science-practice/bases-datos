---
title: 'Tema 3. Álgebra relacional: conjuntos, selección y proyección'
description: Resumen del tema 3 de Bases de Datos para repasar.
sidebar:
  label: '3. Álgebra relacional: conjuntos, selección y proyección'
  order: 3
---

## Elegir filas y columnas

- [[algebra-relacional|Álgebra relacional]]: operaciones que toman relaciones y dan otra relación.
- [[seleccion|Selección]], `σ[condición](R)`: elige filas. Las columnas no cambian.
- [[condiciones-de-seleccion|Condiciones]]: =, ≠, <, >, ≤, ≥, unidas con ∧, ∨ y ¬. Se miran tupla a tupla.
- [[proyeccion|Proyección]], `π[atributos](R)`: elige columnas y [[proyeccion-quita-repetidas|quita las filas repetidas]].
- [[encadenar-operaciones|Encadenar]]: se lee de dentro hacia fuera. No proyectes antes una columna que falta en la condición.
- [[equivalencias-de-seleccion|Dos selecciones seguidas]] equivalen a una con ∧.

## Dos relaciones

- [[relaciones-compatibles|Compatibles]]: mismo número de atributos y dominios compatibles.
- [[union-interseccion-diferencia|Unión]] ∪, **intersección** ∩ y **diferencia** −. Solo la diferencia depende del orden.
- [[diferencia-para-lo-que-falta|"Ninguno"]] se resuelve con diferencia: todos menos los que sí.
- [[producto-de-relaciones|Producto]], ×: todas las parejas. r · s tuplas y la suma de los atributos.
- [[renombrar|Renombrar]], ρ: cambia nombres, no datos.

## Para comprobar

- [[tamano-de-un-resultado|Tamaños]]: σ y π, como mucho r; ∪, como mucho r + s; ∩, como mucho la menor; ×, justo r · s.
- [[operaciones-basicas|Básicas]]: σ, π, ∪, − y ×, más ρ. R ∩ S = R − (R − S).
- [[otras-notaciones|Otra notación]]: R(condición) es selección y R[atributos], proyección.
