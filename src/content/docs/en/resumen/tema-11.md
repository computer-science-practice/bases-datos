---
title: 'Topic 11. Triggers'
description: Summary of Databases topic 11 for revision.
sidebar:
  label: '11. Triggers'
  order: 11
---

## What it is

- [[disparador|Trigger]]: code that fires on its own with an event. Event, moment and action.
- In PostgreSQL, a [[funcion-de-disparador|function]] that returns `trigger` and a [[create-trigger|CREATE TRIGGER]] that says when.
- [[new-y-old|NEW]]: the row as it is going to be; `OLD`: as it was. In `INSERT` there is no `OLD`; in `DELETE`, there is no `NEW`.

## When it fires

- [[before-y-after|BEFORE]]: reject or correct. `RETURN NEW` saves; a null skips the row.
- `AFTER`: what comes next, such as [[guardar-un-historial|a history]].
- [[por-fila-o-por-instruccion|FOR EACH ROW]], once per row; `FOR EACH STATEMENT`, once per statement.
- [[varios-sucesos|Several events]]: `INSERT OR DELETE`, and `TG_OP` says which.

## Beware

- [[disparadores-en-cadena|In a chain]]: one can fire others, or itself.
- [[inconvenientes-de-los-disparadores|They are not visible]]: short, only for what must always be met, and written down.
