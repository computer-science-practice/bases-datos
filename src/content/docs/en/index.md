---
title: Databases
description: Study material for learning relational databases (tables and keys, relational algebra, SQL, procedures and triggers, transactions and JDBC), for Computer Science degree students.
tableOfContents: false
---

Almost every program you use keeps its data in a database. This subject teaches how to use one well: what a
table is and what keeps it consistent, how to ask for exactly what you are looking for with SQL, how to
program rules that always hold, what happens when two people change the same thing at once, and how to do all
of that from a Java program.

A single example runs through the subject: the database of some local running races, with their runners, clubs
and entries. The SQL is that of PostgreSQL, and many exercises really run it in the browser, with nothing to
install.

How tables are designed from a problem, indexes, views and permissions are explained in
[Database Design](https://computer-science-practice.github.io/diseno-bases-datos/en/), which comes afterwards.

Depending on the university, this subject has other names, such as "Fundamentos de Bases de Datos" or
"Introducción a las Bases de Datos" in Spanish. The content may also vary: compare it with the syllabus of your
own course.

## What you will find

- **Lessons**: the full explanation of each topic, with original examples.
- **Concepts**: one card per definition, rule or method. Linked terms in the text open a small window
  with the definition, without leaving the page.
- **Summary**: each topic on one page, for revision.
- **[Exercises](ejercicios/)**: questions and SQL queries that run in the browser, with hints and an
  explanation of each answer, and an exam for each topic.
- **[Quick practice](practica-rapida/)**: random exercises one at a time, for when you have a
  moment. You choose the topics and the level, and stop whenever you want.
- **[Final exam](examen-final/)**: ten intermediate and hard questions from the topics you
  choose, without knowing which topic each one comes from.
- **[Resources](recursos/)**: documentation, open books and free tools.
- **[References](referencias/)**: where the material comes from, with the subject's bibliography.


Each topic builds on the previous ones, so it is best to follow the order.

## The topics

### The relational model

1. [Databases and DBMSs](temario/tema-1/) · [summary](resumen/tema-1/) · [exercises](ejercicios/tema-1/) · [exam](ejercicios/tema-1/examen/)
2. [Relations, keys and integrity](temario/tema-2/) · [summary](resumen/tema-2/) · [exercises](ejercicios/tema-2/) · [exam](ejercicios/tema-2/examen/)
3. [Relational algebra: sets, selection and projection](temario/tema-3/) · [summary](resumen/tema-3/) · [exercises](ejercicios/tema-3/) · [exam](ejercicios/tema-3/examen/)
4. [Relational algebra: joins](temario/tema-4/) · [summary](resumen/tema-4/) · [exercises](ejercicios/tema-4/) · [exam](ejercicios/tema-4/examen/)

### SQL

5. [Creating tables and changing data](temario/tema-5/) · [summary](resumen/tema-5/) · [exercises](ejercicios/tema-5/) · [exam](ejercicios/tema-5/examen/)
6. [Querying one table](temario/tema-6/) · [summary](resumen/tema-6/) · [exercises](ejercicios/tema-6/) · [exam](ejercicios/tema-6/examen/)
7. [Grouping and summarising](temario/tema-7/) · [summary](resumen/tema-7/) · [exercises](ejercicios/tema-7/) · [exam](ejercicios/tema-7/examen/)
8. [Joining tables](temario/tema-8/) · [summary](resumen/tema-8/) · [exercises](ejercicios/tema-8/) · [exam](ejercicios/tema-8/examen/)
9. [Subqueries, and from algebra to SQL](temario/tema-9/) · [summary](resumen/tema-9/) · [exercises](ejercicios/tema-9/) · [exam](ejercicios/tema-9/examen/)

### Programming in the database

10. [Stored procedures](temario/tema-10/) · [summary](resumen/tema-10/) · [exercises](ejercicios/tema-10/) · [exam](ejercicios/tema-10/examen/)
11. [Triggers](temario/tema-11/) · [summary](resumen/tema-11/) · [exercises](ejercicios/tema-11/) · [exam](ejercicios/tema-11/examen/)
12. [Constraint, trigger or procedure?](temario/tema-12/) · [summary](resumen/tema-12/) · [exercises](ejercicios/tema-12/) · [exam](ejercicios/tema-12/examen/)

### Transactions

13. [Transactions and interference](temario/tema-13/) · [summary](resumen/tema-13/) · [exercises](ejercicios/tema-13/) · [exam](ejercicios/tema-13/examen/)
14. [Serialisability and recoverability](temario/tema-14/) · [summary](resumen/tema-14/) · [exercises](ejercicios/tema-14/) · [exam](ejercicios/tema-14/examen/)
15. [Locks and deadlocks](temario/tema-15/) · [summary](resumen/tema-15/) · [exercises](ejercicios/tema-15/) · [exam](ejercicios/tema-15/examen/)
16. [Isolation levels and recovery](temario/tema-16/) · [summary](resumen/tema-16/) · [exercises](ejercicios/tema-16/) · [exam](ejercicios/tema-16/examen/)

### From a program and beyond

17. [JDBC: connecting and querying](temario/tema-17/) · [summary](resumen/tema-17/) · [exercises](ejercicios/tema-17/) · [exam](ejercicios/tema-17/examen/)
18. [JDBC: parameters, SQL injection, errors and transactions](temario/tema-18/) · [summary](resumen/tema-18/) · [exercises](ejercicios/tema-18/) · [exam](ejercicios/tema-18/examen/)
19. [Beyond the relational model](temario/tema-19/) · [summary](resumen/tema-19/) · [exercises](ejercicios/tema-19/) · [exam](ejercicios/tema-19/examen/)

