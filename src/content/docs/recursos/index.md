---
title: Recursos
description: Recursos externos para Bases de Datos.
sidebar:
  order: 0
tableOfContents: false
---

Webs para practicar, libros, vídeos y documentación de fuera de esta web que sirven para la asignatura.
Todos son gratuitos y ninguno pide cuenta. En cada uno se indica el idioma y los temas con los que más
ayuda.

## Para practicar

- **[RelaX](https://dbis-uibk.github.io/relax/)** · inglés. Una calculadora de álgebra relacional, de la
  Universidad de Innsbruck: escribes una expresión, la ejecuta sobre unas tablas de ejemplo y dibuja su árbol.
  También traduce consultas de SQL a álgebra. Temas 3, 4 y 9.
- **[PostgreSQL Exercises](https://pgexercises.com/)** · inglés. Consultas de dificultad creciente sobre un
  club deportivo, con solución comentada. Usa PostgreSQL, como esta asignatura. Temas 6 a 9.
- **[SQLBolt](https://sqlbolt.com/)** · inglés. Un curso muy corto, con una explicación y unas consultas en
  cada lección. Va bien si es tu primer contacto con SQL. Temas 5 a 8.
- **[SQL Detective](https://raulesteveza.github.io/games/SQL_Detective/)** · español e inglés. Una novela
  policíaca que se resuelve escribiendo consultas: 24 casos, del `SELECT` más sencillo a `JOIN`, `GROUP BY` y
  subconsultas. Usa SQLite, así que algún detalle cambia respecto a PostgreSQL: por ejemplo, su `LIKE` no
  distingue mayúsculas. Temas 6 a 9.
- **[SQL Murder Mystery](https://mystery.knightlab.com/)** · inglés. Un solo caso, un asesinato, que se
  investiga con consultas a varias tablas. Temas 6 y 8.
- **[PGlite](https://pglite.dev/repl/)** · inglés. PostgreSQL dentro del navegador, con una base de datos vacía
  para probar lo que quieras: tablas, funciones, disparadores. Es lo que usan los ejercicios de esta web. Temas 5
  a 12.

## Libros y vídeos

- **[Database System Concepts](https://www.db-book.com/)** · inglés. La web de uno de los libros de la
  bibliografía. El libro es de pago, pero publica sus
  [diapositivas](https://www.db-book.com/slides-dir/index.html) y las
  [soluciones de los ejercicios de práctica](https://www.db-book.com/Practice-Exercises/index-solu.html). Toda la
  asignatura.
- **[Intro to Database Systems, Universidad Carnegie Mellon](https://www.youtube.com/playlist?list=PLSE8ODhjZXjYMAgsGH-GtY5rJYZ6zjsd5)**
  · inglés. Clases grabadas de un curso muy conocido. Interesan la 1 y la 2, del modelo relacional y SQL, y de
  la 17 a la 22, de transacciones, bloqueos y recuperación. Va más allá de esta asignatura. Temas 1 a 9 y 13 a
  16.
- **[The Internals of PostgreSQL](https://www.interdb.jp/pg/)** · inglés. Un libro en línea sobre cómo funciona
  PostgreSQL por dentro. El
  [capítulo 5](https://www.interdb.jp/pg/pgsql05/index.html) cuenta cómo guarda varias versiones de cada fila
  para que leer no espere a escribir. Es avanzado. Temas 15 y 16.

## Documentación de PostgreSQL

La documentación oficial, en inglés. Es la referencia cuando haga falta saber exactamente qué admite PostgreSQL.

- **[Tutorial](https://www.postgresql.org/docs/current/tutorial.html)**: de crear una tabla a las
  transacciones. Temas 5 a 9 y 13.
- **[Queries](https://www.postgresql.org/docs/current/queries.html)**: todas las partes de una consulta. Temas 6
  a 9.
- **[PL/pgSQL](https://www.postgresql.org/docs/current/plpgsql.html)**: el lenguaje de los procedimientos y las
  funciones. Temas 10 a 12.
- **[Triggers](https://www.postgresql.org/docs/current/triggers.html)**: los disparadores. Temas 11 y 12.
- **[Transaction Isolation](https://www.postgresql.org/docs/current/transaction-iso.html)** y
  **[Explicit Locking](https://www.postgresql.org/docs/current/explicit-locking.html)**: qué garantiza cada nivel de
  aislamiento y qué bloqueos hay. Temas 15 y 16.

## Desde un programa

- **[JDBC Basics](https://docs.oracle.com/javase/tutorial/jdbc/basics/index.html)** · inglés. El tutorial de
  Java, con ejemplos completos. Está escrito para Java 8, pero lo básico de JDBC no ha cambiado. Temas 17 y 18.
- **[Documentación del driver de PostgreSQL](https://jdbc.postgresql.org/documentation/)** · inglés. Cómo se
  instala, qué lleva la URL de conexión y qué opciones tiene. Temas 17 y 18.
- **[SQL Injection Prevention, de OWASP](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html)**
  · inglés. Cómo evitar la inyección SQL, en una página. Tema 18.

## Otros modelos

- **[NoSQL Key Points](https://martinfowler.com/articles/nosqlKeyPoints.html)** · inglés. Las ideas principales
  sobre las bases de datos NoSQL, en una página y sin entusiasmos. Tema 19.
- **[Introducción a MongoDB](https://www.mongodb.com/docs/manual/introduction/)**,
  **[tipos de datos de Redis](https://redis.io/docs/latest/develop/data-types/)** y
  **[qué es Cypher](https://neo4j.com/docs/getting-started/cypher/)** · inglés. La documentación oficial de una
  base de datos de documentos, una de clave-valor y una de grafos. Tema 19.
