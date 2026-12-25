---
title: 'Topic 2. Relations, keys and integrity'
description: Summary of Databases topic 2 for revision.
sidebar:
  label: '2. Relations, keys and integrity'
  order: 2
---

## The relation

- [[relacion|Relation]]: name, attributes (columns) and a set of tuples (rows).
- [[dominio|Domain]]: the values an attribute can take.
- [[grado-y-cardinalidad|Degree]]: how many attributes. **Cardinality**: how many tuples.
- [[esquema-de-relacion|Schema]]: `runner(number, name, birth_year, club)`.
- [[propiedades-de-una-relacion|Properties]]: no repeated tuples, no order and atomic values. SQL allows repeated rows if there is no key.
- [[valor-nulo|Null]]: there is no value. It is not zero or empty text, and it is not equal to anything.

## Keys

- [[superclave|Superkey]]: identifies the tuples.
- [[clave-candidata|Candidate key]]: a superkey with nothing to spare. There can be several.
- [[clave-depende-de-las-reglas|Keys come from the rules]], not from the rows there are today.
- [[clave-primaria|Primary key]]: the chosen candidate. The rest are alternate keys.
- [[clave-foranea|Foreign key]]: points to the key of a table.

## Integrity

- [[integridad-de-entidad|Entity]]: the primary key cannot have nulls.
- [[integridad-referencial|Referential]]: the foreign key points to something that exists, or is null.
- [[acciones-referenciales|When the target is deleted]]: reject, cascade, set null or set the default value.
- [[restriccion-de-dominio|Domain]]: limits on the values of an attribute.
