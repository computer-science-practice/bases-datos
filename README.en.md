# Databases

The Databases subject of **Computer Science Practice**, a project with study material for the Computer
Engineering degree: tables, keys and relational algebra, queries in SQL, stored procedures and triggers,
transactions and locks, and how a database is used from a Java program. The SQL is PostgreSQL's. The content
follows the curricula of Spanish universities.

Website: https://computer-science-practice.github.io/bases-datos/en/

## Content

| Section | What it includes |
|---|---|
| Lessons | A full explanation of each topic, with original examples. |
| Concepts | One card per concept: definitions, SQL statements, rules, methods… |
| Summary | A condensed version of each topic, for revision. |
| Exercises | 570 exercises at three levels, with hints and an explained solution, and an exam per topic: questions about queries, transaction schedules and programs, and others on writing SQL, which runs in PostgreSQL inside the browser. |
| Quick practice | Random exercises one at a time, from the topics and levels you choose. |
| Final exam | Ten random questions from the topics you choose. |
| Resources | Practice sites, books, videos and the PostgreSQL and JDBC documentation. |
| References | Where the material comes from, with the subject bibliography. |

Everything is in Spanish and English. Spanish is the reference version.

## Syllabus

Nineteen topics in five blocks:

**The relational model**

1. [Databases and DBMSs](https://computer-science-practice.github.io/bases-datos/en/temario/tema-1/)
2. [Relations, keys and integrity](https://computer-science-practice.github.io/bases-datos/en/temario/tema-2/)
3. [Relational algebra: sets, selection and projection](https://computer-science-practice.github.io/bases-datos/en/temario/tema-3/)
4. [Relational algebra: joins](https://computer-science-practice.github.io/bases-datos/en/temario/tema-4/)

**SQL**

5. [Creating tables and changing data](https://computer-science-practice.github.io/bases-datos/en/temario/tema-5/)
6. [Querying one table](https://computer-science-practice.github.io/bases-datos/en/temario/tema-6/)
7. [Grouping and summarising](https://computer-science-practice.github.io/bases-datos/en/temario/tema-7/)
8. [Joining tables](https://computer-science-practice.github.io/bases-datos/en/temario/tema-8/)
9. [Subqueries, and from algebra to SQL](https://computer-science-practice.github.io/bases-datos/en/temario/tema-9/)

**Programming in the database**

10. [Stored procedures](https://computer-science-practice.github.io/bases-datos/en/temario/tema-10/)
11. [Triggers](https://computer-science-practice.github.io/bases-datos/en/temario/tema-11/)
12. [Constraint, trigger or procedure?](https://computer-science-practice.github.io/bases-datos/en/temario/tema-12/)

**Transactions**

13. [Transactions and interference](https://computer-science-practice.github.io/bases-datos/en/temario/tema-13/)
14. [Serialisability and recoverability](https://computer-science-practice.github.io/bases-datos/en/temario/tema-14/)
15. [Locks and deadlocks](https://computer-science-practice.github.io/bases-datos/en/temario/tema-15/)
16. [Isolation levels and recovery](https://computer-science-practice.github.io/bases-datos/en/temario/tema-16/)

**From a program and beyond**

17. [JDBC: connecting and querying](https://computer-science-practice.github.io/bases-datos/en/temario/tema-17/)
18. [JDBC: parameters, SQL injection, errors and transactions](https://computer-science-practice.github.io/bases-datos/en/temario/tema-18/)
19. [Beyond the relational model](https://computer-science-practice.github.io/bases-datos/en/temario/tema-19/)

## Structure

```
src/content/docs/        ← pages in Spanish
src/content/docs/en/     ← the same pages in English
src/content/conceptos/   ← concept cards (one YAML file each, in both languages)
src/content/ejercicios/  ← questions for each topic (one YAML file each, in both languages)
src/content/temas/       ← how many questions of each level appear in practice and in the exam
astro.config.mjs         ← subject configuration
```

The shared configuration, header, footer and deployment come from the shared
[toolkit](https://github.com/computer-science-practice/toolkit) repository.

## Deployment

Changes go in through pull requests: `main` is protected and only what passes the tests, the build
and the site checks, which run automatically on every pull request, is merged. Every merge into
`main` publishes the site to GitHub Pages automatically.

## Licence

- **Content** (everything in `src/content/`: lessons, concepts, summaries, exercises and
  exams): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.en)
  ([legal code](LICENSE-CONTENT)). You may share and adapt it with credit to Computer Science
  Practice, for non-commercial purposes and under the same licence.
- **Code** (everything else): [MIT licence](LICENSE).
