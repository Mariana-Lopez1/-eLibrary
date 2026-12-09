const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);
require('dotenv').config();
const mongoose = require('mongoose');
const Categoria = require('../models/Categoria');
const Libro = require('../models/Libro');

const categorias = [
  { nombre: 'Novela', descripcion: 'Libros de narrativa' },
  { nombre: 'Ciencia ficción', descripcion: 'Historias del futuro y la tecnología' },
  { nombre: 'Historia', descripcion: 'Libros de historia y sociedad' },
  { nombre: 'Ciencia y tecnología', descripcion: 'Divulgación científica y programación' },
  { nombre: 'Infantil y juvenil', descripcion: 'Lecturas para niños y jóvenes' },
];

// Orden de cada fila: título, autor, año, categoría, ejemplares totales, ejemplares disponibles
const libros = [
  ['Cien años de soledad', 'Gabriel García Márquez', 1967, 'Novela', 4, 3],
  ['El amor en los tiempos del cólera', 'Gabriel García Márquez', 1985, 'Novela', 3, 3],
  ['Pedro Páramo', 'Juan Rulfo', 1955, 'Novela', 5, 4],
  ['La casa de los espíritus', 'Isabel Allende', 1982, 'Novela', 3, 0],
  ['Don Quijote de la Mancha', 'Miguel de Cervantes', 1605, 'Novela', 2, 2],
  ['Fundación', 'Isaac Asimov', 1951, 'Ciencia ficción', 3, 3],
  ['Dune', 'Frank Herbert', 1965, 'Ciencia ficción', 4, 2],
  ['1984', 'George Orwell', 1949, 'Ciencia ficción', 5, 5],
  ['Fahrenheit 451', 'Ray Bradbury', 1953, 'Ciencia ficción', 3, 1],
  ['Sapiens', 'Yuval Noah Harari', 2011, 'Historia', 4, 4],
  ['Armas, gérmenes y acero', 'Jared Diamond', 1997, 'Historia', 2, 2],
  ['El laberinto de la soledad', 'Octavio Paz', 1950, 'Historia', 3, 0],
  ['Breve historia del tiempo', 'Stephen Hawking', 1988, 'Ciencia y tecnología', 3, 3],
  ['Código limpio', 'Robert C. Martin', 2008, 'Ciencia y tecnología', 2, 1],
  ['Cosmos', 'Carl Sagan', 1980, 'Ciencia y tecnología', 3, 3],
  ['El principito', 'Antoine de Saint-Exupéry', 1943, 'Infantil y juvenil', 6, 5],
  ['Matilda', 'Roald Dahl', 1988, 'Infantil y juvenil', 4, 4],
  ['Harry Potter y la piedra filosofal', 'J. K. Rowling', 1997, 'Infantil y juvenil', 5, 2],
];

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Conectado a MongoDB');

  // Se borran los datos anteriores para poder correr el seed varias veces sin duplicar
  await Libro.deleteMany({});
  await Categoria.deleteMany({});

  const categoriasCreadas = await Categoria.insertMany(categorias);

  // Diccionario { 'Novela': id, 'Historia': id, ... }
  const idPorNombre = {};
  categoriasCreadas.forEach((c) => {
    idPorNombre[c.nombre] = c._id;
  });

  const documentos = libros.map(([titulo, autor, anio, categoria, totales, disponibles], i) => ({
    titulo,
    autor,
    anio,
    // ISBN ficticios, solo para datos de prueba
    isbn: `978-00000${String(i + 1).padStart(5, '0')}`,
    categoria: idPorNombre[categoria],
    ejemplaresTotales: totales,
    ejemplaresDisponibles: disponibles,
  }));

  await Libro.insertMany(documentos);

  console.log(`Se cargaron ${categoriasCreadas.length} categorías y ${documentos.length} libros`);
}

seed()
  .catch((error) => {
    console.error('Error en el seed:', error.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());