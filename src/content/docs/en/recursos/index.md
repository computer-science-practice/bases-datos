---
title: Resources
description: External resources for Databases.
sidebar:
  order: 0
tableOfContents: false
---

Practice sites, books, videos and documentation from outside this website that are useful for the subject. They are
all free and none asks for an account. Each one shows its language and the topics it helps with most.

## To practise

- **[RelaX](https://dbis-uibk.github.io/relax/)** · English. A relational algebra calculator from the University
  of Innsbruck: you write an expression, it runs it on some sample tables and draws its tree. It also translates
  SQL queries into algebra. Topics 3, 4 and 9.
- **[PostgreSQL Exercises](https://pgexercises.com/)** · English. Queries of increasing difficulty about a sports
  club, with an explained solution. It uses PostgreSQL, like this subject. Topics 6 to 9.
- **[SQLBolt](https://sqlbolt.com/)** · English. A very short course, with an explanation and a few queries in
  each lesson. It is a good choice if SQL is new to you. Topics 5 to 8.
- **[SQL Detective](https://raulesteveza.github.io/games/SQL_Detective/)** · Spanish and English. A detective
  story you solve by writing queries: 24 cases, from the simplest `SELECT` to `JOIN`, `GROUP BY` and subqueries. It
  uses SQLite, so some details differ from PostgreSQL: for example, its `LIKE` is not case-sensitive. Topics 6
  to 9.
- **[SQL Murder Mystery](https://mystery.knightlab.com/)** · English. A single case, a murder, which you
  investigate by querying several tables. Topics 6 and 8.
- **[PGlite](https://pglite.dev/repl/)** · English. PostgreSQL inside the browser, with an empty database to try
  anything you like: tables, functions, triggers. It is what the exercises on this website use. Topics 5 to 12.

## Books and videos

- **[Database System Concepts](https://www.db-book.com/)** · English. The website of one of the books in the
  bibliography. The book is not free, but the site publishes its
  [slides](https://www.db-book.com/slides-dir/index.html) and the
  [solutions to the practice exercises](https://www.db-book.com/Practice-Exercises/index-solu.html). The whole
  subject.
- **[Intro to Database Systems, Carnegie Mellon University](https://www.youtube.com/playlist?list=PLSE8ODhjZXjYMAgsGH-GtY5rJYZ6zjsd5)**
  · English. Recorded lectures from a very well-known course. The useful ones are 1 and 2, on the relational model
  and SQL, and 17 to 22, on transactions, locks and recovery. It goes beyond this subject. Topics 1 to 9 and 13
  to 16.
- **[The Internals of PostgreSQL](https://www.interdb.jp/pg/)** · English. An online book on how PostgreSQL works
  inside. [Chapter 5](https://www.interdb.jp/pg/pgsql05/index.html) explains how it keeps several versions of each
  row so that reading does not wait for writing. It is advanced. Topics 15 and 16.

## PostgreSQL documentation

The official documentation, in English. It is the reference when you need to know exactly what PostgreSQL accepts.

- **[Tutorial](https://www.postgresql.org/docs/current/tutorial.html)**: from creating a table to transactions.
  Topics 5 to 9 and 13.
- **[Queries](https://www.postgresql.org/docs/current/queries.html)**: every part of a query. Topics 6 to 9.
- **[PL/pgSQL](https://www.postgresql.org/docs/current/plpgsql.html)**: the language of procedures and functions.
  Topics 10 to 12.
- **[Triggers](https://www.postgresql.org/docs/current/triggers.html)**: triggers. Topics 11 and 12.
- **[Transaction Isolation](https://www.postgresql.org/docs/current/transaction-iso.html)** and
  **[Explicit Locking](https://www.postgresql.org/docs/current/explicit-locking.html)**: what each isolation level
  guarantees and which locks there are. Topics 15 and 16.

## From a program

- **[JDBC Basics](https://docs.oracle.com/javase/tutorial/jdbc/basics/index.html)** · English. The Java tutorial,
  with complete examples. It was written for Java 8, but the basics of JDBC have not changed. Topics 17 and 18.
- **[PostgreSQL driver documentation](https://jdbc.postgresql.org/documentation/)** · English. How to install it,
  what goes in the connection URL and which options it has. Topics 17 and 18.
- **[SQL Injection Prevention, by OWASP](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html)**
  · English. How to prevent SQL injection, in one page. Topic 18.

## Other models

- **[NoSQL Key Points](https://martinfowler.com/articles/nosqlKeyPoints.html)** · English. The main ideas about
  NoSQL databases, in one page and without the hype. Topic 19.
- **[Introduction to MongoDB](https://www.mongodb.com/docs/manual/introduction/)**,
  **[Redis data types](https://redis.io/docs/latest/develop/data-types/)** and
  **[what Cypher is](https://neo4j.com/docs/getting-started/cypher/)** · English. The official documentation of a
  document database, a key-value one and a graph one. Topic 19.
