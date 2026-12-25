---
title: Bases de Datos
description: Material de refuerzo para aprender bases de datos relacionales (tablas y claves, álgebra relacional, SQL, procedimientos y disparadores, transacciones y JDBC), para el Grado en Ingeniería Informática.
tableOfContents: false
---

Casi todos los programas que usas guardan sus datos en una base de datos. Esta asignatura enseña a usarla
bien: qué es una tabla y qué la mantiene coherente, cómo se pide exactamente lo que se busca con SQL, cómo se
programan reglas que se cumplen siempre, qué pasa cuando dos personas cambian lo mismo a la vez y cómo se hace
todo eso desde un programa en Java.

Un mismo ejemplo recorre la asignatura: la base de datos de unas carreras populares, con sus corredores, sus
clubes y sus inscripciones. El SQL es el de PostgreSQL, y muchos ejercicios lo ejecutan de verdad en el
navegador, sin instalar nada.

Cómo se diseñan las tablas a partir de un problema, los índices, las vistas y los permisos se explican en
[Diseño de Bases de Datos](https://computer-science-practice.github.io/diseno-bases-datos/), que va después.

Según la universidad, esta materia tiene otros nombres, como "Fundamentos de Bases de Datos" o "Introducción a
las Bases de Datos". El contenido también puede variar: compáralo con la guía docente de tu asignatura.

## Qué vas a encontrar

- **Temario**: la explicación completa de cada tema, con ejemplos propios.
- **Conceptos**: una ficha por definición, regla o método. Los términos enlazados del texto abren
  una ventanita con la definición, sin salir de la página.
- **Resumen**: cada tema en una página, para repasar.
- **[Ejercicios](ejercicios/)**: preguntas y consultas de SQL que se ejecutan en el navegador, con pistas y la
  explicación de cada respuesta, y un examen por tema.
- **[Práctica rápida](practica-rapida/)**: ejercicios al azar de uno en uno, para un rato suelto.
  Eliges los temas y el nivel, y lo dejas cuando quieras.
- **[Examen final](examen-final/)**: diez preguntas de nivel medio y difícil de los temas que
  elijas, sin saber de cuál es cada una.
- **[Recursos](recursos/)**: documentación, libros abiertos y herramientas gratuitas.
- **[Referencias](referencias/)**: de dónde sale el material, con la bibliografía de la asignatura.


Cada tema se apoya en los anteriores, así que lo mejor es seguir el orden.

## Los temas

### El modelo relacional

1. [Bases de datos y SGBD](temario/tema-1/) · [resumen](resumen/tema-1/) · [ejercicios](ejercicios/tema-1/) · [examen](ejercicios/tema-1/examen/)
2. [Relaciones, claves e integridad](temario/tema-2/) · [resumen](resumen/tema-2/) · [ejercicios](ejercicios/tema-2/) · [examen](ejercicios/tema-2/examen/)
3. [Álgebra relacional: conjuntos, selección y proyección](temario/tema-3/) · [resumen](resumen/tema-3/) · [ejercicios](ejercicios/tema-3/) · [examen](ejercicios/tema-3/examen/)
4. [Álgebra relacional: combinaciones](temario/tema-4/) · [resumen](resumen/tema-4/) · [ejercicios](ejercicios/tema-4/) · [examen](ejercicios/tema-4/examen/)

### SQL

5. [Crear tablas y cambiar datos](temario/tema-5/) · [resumen](resumen/tema-5/) · [ejercicios](ejercicios/tema-5/) · [examen](ejercicios/tema-5/examen/)
6. [Consultar una tabla](temario/tema-6/) · [resumen](resumen/tema-6/) · [ejercicios](ejercicios/tema-6/) · [examen](ejercicios/tema-6/examen/)
7. [Agrupar y resumir](temario/tema-7/) · [resumen](resumen/tema-7/) · [ejercicios](ejercicios/tema-7/) · [examen](ejercicios/tema-7/examen/)
8. [Combinar tablas](temario/tema-8/) · [resumen](resumen/tema-8/) · [ejercicios](ejercicios/tema-8/) · [examen](ejercicios/tema-8/examen/)
9. [Subconsultas, y del álgebra a SQL](temario/tema-9/) · [resumen](resumen/tema-9/) · [ejercicios](ejercicios/tema-9/) · [examen](ejercicios/tema-9/examen/)

### Programar en la base de datos

10. [Procedimientos almacenados](temario/tema-10/) · [resumen](resumen/tema-10/) · [ejercicios](ejercicios/tema-10/) · [examen](ejercicios/tema-10/examen/)
11. [Disparadores](temario/tema-11/) · [resumen](resumen/tema-11/) · [ejercicios](ejercicios/tema-11/) · [examen](ejercicios/tema-11/examen/)
12. [¿Restricción, disparador o procedimiento?](temario/tema-12/) · [resumen](resumen/tema-12/) · [ejercicios](ejercicios/tema-12/) · [examen](ejercicios/tema-12/examen/)

### Transacciones

13. [Transacciones e interferencias](temario/tema-13/) · [resumen](resumen/tema-13/) · [ejercicios](ejercicios/tema-13/) · [examen](ejercicios/tema-13/examen/)
14. [Seriabilidad y recuperabilidad](temario/tema-14/) · [resumen](resumen/tema-14/) · [ejercicios](ejercicios/tema-14/) · [examen](ejercicios/tema-14/examen/)
15. [Bloqueos e interbloqueos](temario/tema-15/) · [resumen](resumen/tema-15/) · [ejercicios](ejercicios/tema-15/) · [examen](ejercicios/tema-15/examen/)
16. [Niveles de aislamiento y recuperación](temario/tema-16/) · [resumen](resumen/tema-16/) · [ejercicios](ejercicios/tema-16/) · [examen](ejercicios/tema-16/examen/)

### Desde un programa y más allá

17. [JDBC: conectar y consultar](temario/tema-17/) · [resumen](resumen/tema-17/) · [ejercicios](ejercicios/tema-17/) · [examen](ejercicios/tema-17/examen/)
18. [JDBC: parámetros, inyección SQL, errores y transacciones](temario/tema-18/) · [resumen](resumen/tema-18/) · [ejercicios](ejercicios/tema-18/) · [examen](ejercicios/tema-18/examen/)
19. [Más allá del modelo relacional](temario/tema-19/) · [resumen](resumen/tema-19/) · [ejercicios](ejercicios/tema-19/) · [examen](ejercicios/tema-19/examen/)

