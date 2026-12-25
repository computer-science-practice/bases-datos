---
title: 'Tema 4. Álgebra relacional: combinaciones'
description: Resumen del tema 4 de Bases de Datos para repasar.
sidebar:
  label: '4. Álgebra relacional: combinaciones'
  order: 4
---

## Combinar

- [[combinacion|Combinación]], R ⋈[condición] S: producto más selección.
- [[tuplas-sin-pareja|Sin pareja, no sale]]. Un nulo nunca tiene pareja.
- [[tipos-de-condicion|Por igualdad]]: solo con =, clave foránea con clave.
- [[combinacion-natural|Natural]], R ⋈ S: iguala todos los atributos que se llaman igual. [[peligro-de-la-natural|Cuidado]] con `nombre`; sin nombres en común es un producto.
- [[cadena-de-combinaciones|Varias tablas]]: de dos en dos, siguiendo las claves. Selecciona pronto y proyecta al final.
- [[combinar-consigo-misma|Consigo misma]]: se renombra una copia, y con < cada pareja sale una vez.
- [[combinacion-externa|Externa]]: ⟕ conserva la izquierda, ⟖ la derecha y ⟗ las dos, con nulos donde falta la pareja.

## División

- [[division|R ÷ S]]: los que están en R con **todas** las tuplas de S.
- [[division-con-operaciones-basicas|Con básicas]]: candidatos menos los que fallan en alguna.

## Para comprobar

- [[tamano-de-una-combinacion|Tamaño]]: por una clave foránea sin nulos salen tantas como en la tabla que apunta.
- [[notacion-de-combinaciones|Otra notación]]: R[A = B]S y `R * S`.
