---
title: 'Tema 11. Disparadores'
description: Resumen del tema 11 de Bases de Datos para repasar.
sidebar:
  label: '11. Disparadores'
  order: 11
---

## Qué es

- [[disparador|Disparador]]: código que salta solo con un suceso. Suceso, momento y acción.
- En PostgreSQL, una [[funcion-de-disparador|función]] que devuelve `trigger` y un [[create-trigger|CREATE TRIGGER]] que dice cuándo.
- [[new-y-old|NEW]]: la fila como va a quedar; `OLD`: como estaba. En `INSERT` no hay `OLD`; en `DELETE`, no hay `NEW`.

## Cuándo salta

- [[before-y-after|BEFORE]]: rechazar o corregir. `RETURN NEW` guarda; un nulo salta la fila.
- `AFTER`: lo que viene después, como [[guardar-un-historial|un historial]].
- [[por-fila-o-por-instruccion|FOR EACH ROW]], una vez por fila; `FOR EACH STATEMENT`, una por instrucción.
- [[varios-sucesos|Varios sucesos]]: `INSERT OR DELETE`, y `TG_OP` dice cuál.

## Cuidado

- [[disparadores-en-cadena|En cadena]]: uno puede disparar a otros, o a sí mismo.
- [[inconvenientes-de-los-disparadores|No se ven]]: cortos, solo para lo que tiene que cumplirse siempre, y anotados.
