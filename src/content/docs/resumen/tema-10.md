---
title: 'Tema 10. Procedimientos almacenados'
description: Resumen del tema 10 de Bases de Datos para repasar.
sidebar:
  label: '10. Procedimientos almacenados'
  order: 10
---

## Escribir uno

- [[procedimiento-almacenado|Procedimiento almacenado]]: programa guardado en la base de datos; se llama con `CALL`.
- [[crear-un-procedimiento|Partes]]: nombre, parámetros, `LANGUAGE plpgsql`, y el cuerpo entre `BEGIN` y `END`.
- [[parametros-de-un-procedimiento|Parámetros]] con prefijo, `p_carrera`, para no confundirlos con columnas.
- [[variables-y-select-into|Variables]] en `DECLARE`; `SELECT … INTO` guarda una fila. `FOUND` dice si hubo alguna.
- [[funcion-almacenada|Función]]: calcula y devuelve con `RETURN`; se usa en un `SELECT`.

## Controlar

- [[condicionales-en-plpgsql|IF … THEN … ELSIF … ELSE … END IF]].
- [[raise-exception|RAISE EXCEPTION]]: para y deshace lo hecho.
- [[capturar-errores|EXCEPTION WHEN]]: captura un error. Solo los que sepas arreglar.
- [[bucles-en-plpgsql|FOR r IN consulta LOOP]]: fila a fila. [[instruccion-o-bucle|Mejor una sola instrucción]] si se puede.
- [[ventajas-de-los-procedimientos|A favor]]: una sola versión y menos viajes. En contra: atan al SGBD.
