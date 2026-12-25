// @ts-check
import { defineSubject } from '@computer-science-practice/toolkit';

export default defineSubject({
	slug: 'bases-datos',
	parts: [
		{ label: { es: 'El modelo relacional', en: 'The relational model' }, topics: [1, 2, 3, 4] },
		{ label: { es: 'SQL', en: 'SQL' }, topics: [5, 6, 7, 8, 9] },
		{ label: { es: 'Programar en la base de datos', en: 'Programming in the database' }, topics: [10, 11, 12] },
		{ label: { es: 'Transacciones', en: 'Transactions' }, topics: [13, 14, 15, 16] },
		{ label: { es: 'Desde un programa y más allá', en: 'From a program and beyond' }, topics: [17, 18, 19] },
	],
	figures: '@computer-science-practice/toolkit/figures/redes/figure.js',
	// Escribir SQL y ejecutarlo en el navegador.
	sql: true,
	name: { es: 'Bases de Datos', en: 'Databases' },
	starlight: {
		customCss: [
			'@computer-science-practice/toolkit/styles/uml.css',
			'@computer-science-practice/toolkit/styles/redes.css',
			'@computer-science-practice/toolkit/styles/figures.css',
			'@computer-science-practice/toolkit/programming/styles/codigo.css',
			'@computer-science-practice/toolkit/programming/styles/figuras.css',
			'./src/styles/bases-datos.css',
		],
	},
	description: {
		es: 'Bases de datos relacionales desde cero: tablas y claves, álgebra relacional, SQL, procedimientos y disparadores, transacciones y programas en Java que usan la base de datos.',
		en: 'Relational databases from scratch: tables and keys, relational algebra, SQL, procedures and triggers, transactions and Java programs that use the database.',
	},
});
