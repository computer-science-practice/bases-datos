# Bases de Datos

Asignatura de Bases de Datos de **Computer Science Practice**, un proyecto con material de refuerzo
para el Grado en Ingeniería Informática: tablas, claves y álgebra relacional, consultas en SQL,
procedimientos almacenados y disparadores, transacciones y bloqueos, y cómo se usa una base de datos desde
un programa en Java. El SQL es el de PostgreSQL. El contenido sigue los planes de estudio de las
universidades españolas.

Web: https://computer-science-practice.github.io/bases-datos/

## Contenido

| Sección | Qué incluye |
|---|---|
| Temario | Explicación completa de cada tema, con ejemplos propios. |
| Conceptos | Una ficha por concepto: definiciones, instrucciones de SQL, reglas, métodos… |
| Resumen | Versión condensada de cada tema, para repasar. |
| Ejercicios | 570 ejercicios de tres niveles, con pistas y solución razonada, y un examen por tema: preguntas sobre consultas, horarios de transacciones y programas, y otros de escribir SQL, que se ejecuta en PostgreSQL dentro del navegador. |
| Práctica rápida | Ejercicios al azar de uno en uno, de los temas y niveles que elijas. |
| Examen final | Diez preguntas al azar de los temas que elijas. |
| Recursos | Webs para practicar, libros, vídeos y documentación de PostgreSQL y de JDBC. |
| Referencias | De dónde sale el material, con la bibliografía de la asignatura. |

Todo está en español y en inglés. El español es la versión de referencia.

## Temario

Diecinueve temas en cinco bloques:

**El modelo relacional**

1. [Bases de datos y SGBD](https://computer-science-practice.github.io/bases-datos/temario/tema-1/)
2. [Relaciones, claves e integridad](https://computer-science-practice.github.io/bases-datos/temario/tema-2/)
3. [Álgebra relacional: conjuntos, selección y proyección](https://computer-science-practice.github.io/bases-datos/temario/tema-3/)
4. [Álgebra relacional: combinaciones](https://computer-science-practice.github.io/bases-datos/temario/tema-4/)

**SQL**

5. [Crear tablas y cambiar datos](https://computer-science-practice.github.io/bases-datos/temario/tema-5/)
6. [Consultar una tabla](https://computer-science-practice.github.io/bases-datos/temario/tema-6/)
7. [Agrupar y resumir](https://computer-science-practice.github.io/bases-datos/temario/tema-7/)
8. [Combinar tablas](https://computer-science-practice.github.io/bases-datos/temario/tema-8/)
9. [Subconsultas, y del álgebra a SQL](https://computer-science-practice.github.io/bases-datos/temario/tema-9/)

**Programar en la base de datos**

10. [Procedimientos almacenados](https://computer-science-practice.github.io/bases-datos/temario/tema-10/)
11. [Disparadores](https://computer-science-practice.github.io/bases-datos/temario/tema-11/)
12. [¿Restricción, disparador o procedimiento?](https://computer-science-practice.github.io/bases-datos/temario/tema-12/)

**Transacciones**

13. [Transacciones e interferencias](https://computer-science-practice.github.io/bases-datos/temario/tema-13/)
14. [Seriabilidad y recuperabilidad](https://computer-science-practice.github.io/bases-datos/temario/tema-14/)
15. [Bloqueos e interbloqueos](https://computer-science-practice.github.io/bases-datos/temario/tema-15/)
16. [Niveles de aislamiento y recuperación](https://computer-science-practice.github.io/bases-datos/temario/tema-16/)

**Desde un programa y más allá**

17. [JDBC: conectar y consultar](https://computer-science-practice.github.io/bases-datos/temario/tema-17/)
18. [JDBC: parámetros, inyección SQL, errores y transacciones](https://computer-science-practice.github.io/bases-datos/temario/tema-18/)
19. [Más allá del modelo relacional](https://computer-science-practice.github.io/bases-datos/temario/tema-19/)

## Estructura

```
src/content/docs/        ← páginas en español
src/content/docs/en/     ← las mismas páginas en inglés
src/content/conceptos/   ← fichas de concepto (una por archivo YAML, en los dos idiomas)
src/content/ejercicios/  ← preguntas de cada tema (una por archivo YAML, en los dos idiomas)
src/content/temas/       ← cuántas preguntas de cada nivel salen en la práctica y en el examen
astro.config.mjs         ← configuración de la asignatura
```

La configuración común, el encabezado, el pie y el despliegue vienen del repositorio compartido
[toolkit](https://github.com/computer-science-practice/toolkit).

## Despliegue

Los cambios entran por pull request: `main` está protegida y solo se une lo que pasa las pruebas,
la compilación y las comprobaciones de la web, que se lanzan solas en cada pull request. Cada unión a
`main` publica la web en GitHub Pages automáticamente.

## Licencia

- **Contenido** (todo lo que hay en `src/content/`: temario, conceptos, resúmenes, ejercicios y
  exámenes): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es)
  ([texto legal](LICENSE-CONTENT)). Puedes compartirlo y adaptarlo citando a Computer Science
  Practice, sin fines comerciales y con la misma licencia.
- **Código** (el resto): [licencia MIT](LICENSE).
