---
title: 'Topic 1. Databases and DBMSs'
description: Summary of Databases topic 1 for revision.
sidebar:
  label: '1. Databases and DBMSs'
  order: 1
---

## Database and DBMS

- [[base-de-datos|Database]]: related data, organised so that several people and programs can use it.
- [[sistema-gestor-de-bases-de-datos|DBMS]]: the program that handles it (PostgreSQL, Oracle, MySQL, SQLite).
- [[redundancia|Redundancy]]: the same piece of data stored several times. It leads to inconsistency.
- [[servicios-del-sgbd|What a DBMS gives]]: queries, integrity, concurrency, recovery and security.

## Schema and levels

- [[esquema-y-datos|Schema]]: the description (tables, columns, rules); it changes little. **Data**: what is inside now. The schema is kept in the catalogue.
- [[niveles-de-una-base-de-datos|Three levels]]: external (what each one sees), conceptual (all the tables), internal (how it is stored).
- Physical [[independencia-de-los-datos|independence]]: the storage changes, not the tables. Logical: the tables change, not what each one sees; it is harder.

## Use

- [[lenguaje-sql|SQL]]: declarative, you say what and not how. DDL (`CREATE`, `ALTER`, `DROP`), DML (`SELECT`, `INSERT`, `UPDATE`, `DELETE`), DCL (`GRANT`, `REVOKE`).
- [[arquitectura-cliente-servidor|Client-server]]: the client sends SQL; the DBMS answers with rows or an error. SQLite has no server.
- [[usuarios-de-una-base-de-datos|People]]: administrator, design, programming and end users.
- [[modelo-de-datos|Data model]]: structures, operations and rules. The relational one (Codd, 1970) uses tables.
