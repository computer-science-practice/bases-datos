---
title: 'Tema 1. Bases de datos y SGBD'
description: Resumen del tema 1 de Bases de Datos para repasar.
sidebar:
  label: '1. Bases de datos y SGBD'
  order: 1
---

## Base de datos y SGBD

- [[base-de-datos|Base de datos]]: datos relacionados, organizados para que los usen varias personas y programas.
- [[sistema-gestor-de-bases-de-datos|SGBD]]: el programa que la maneja (PostgreSQL, Oracle, MySQL, SQLite).
- [[redundancia|Redundancia]]: el mismo dato guardado varias veces. Lleva a la inconsistencia.
- [[servicios-del-sgbd|Qué da un SGBD]]: consultas, integridad, concurrencia, recuperación y seguridad.

## Esquema y niveles

- [[esquema-y-datos|Esquema]]: la descripción (tablas, columnas, reglas); cambia poco. **Datos**: lo que hay dentro ahora. El esquema se guarda en el catálogo.
- [[niveles-de-una-base-de-datos|Tres niveles]]: externo (lo que ve cada uno), conceptual (todas las tablas), interno (cómo se guarda).
- [[independencia-de-los-datos|Independencia]] física: cambia el almacenamiento, no las tablas. Lógica: cambian las tablas, no lo que ve cada uno; cuesta más.

## Uso

- [[lenguaje-sql|SQL]]: declarativo, se dice qué y no cómo. LDD (`CREATE`, `ALTER`, `DROP`), LMD (`SELECT`, `INSERT`, `UPDATE`, `DELETE`), LCD (`GRANT`, `REVOKE`).
- [[arquitectura-cliente-servidor|Cliente-servidor]]: el cliente envía SQL; el SGBD contesta con filas o un error. SQLite no tiene servidor.
- [[usuarios-de-una-base-de-datos|Personas]]: administrador, diseño, programación y usuarios finales.
- [[modelo-de-datos|Modelo de datos]]: estructuras, operaciones y reglas. El relacional (Codd, 1970) usa tablas.
