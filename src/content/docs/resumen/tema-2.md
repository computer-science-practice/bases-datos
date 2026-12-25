---
title: 'Tema 2. Relaciones, claves e integridad'
description: Resumen del tema 2 de Bases de Datos para repasar.
sidebar:
  label: '2. Relaciones, claves e integridad'
  order: 2
---

## La relación

- [[relacion|Relación]]: nombre, atributos (columnas) y un conjunto de tuplas (filas).
- [[dominio|Dominio]]: los valores que puede tomar un atributo.
- [[grado-y-cardinalidad|Grado]]: cuántos atributos. **Cardinalidad**: cuántas tuplas.
- [[esquema-de-relacion|Esquema]]: `corredor(numero, nombre, anio, club)`.
- [[propiedades-de-una-relacion|Propiedades]]: sin tuplas repetidas, sin orden y con valores atómicos. SQL admite filas repetidas si no hay clave.
- [[valor-nulo|Nulo]]: no hay valor. No es cero ni texto vacío, y no es igual a nada.

## Claves

- [[superclave|Superclave]]: identifica las tuplas.
- [[clave-candidata|Clave candidata]]: superclave a la que no le sobra nada. Puede haber varias.
- [[clave-depende-de-las-reglas|Las claves salen de las reglas]], no de las filas que hay hoy.
- [[clave-primaria|Clave primaria]]: la candidata elegida. Las demás son alternativas.
- [[clave-foranea|Clave foránea]] o ajena: apunta a la clave de una tabla.

## Integridad

- [[integridad-de-entidad|De entidad]]: la clave primaria no puede tener nulos.
- [[integridad-referencial|Referencial]]: la clave foránea apunta a algo que existe, o es nula.
- [[acciones-referenciales|Al borrar el destino]]: rechazar, en cascada, poner nulo o el valor por defecto.
- [[restriccion-de-dominio|De dominio]]: límites a los valores de un atributo.
