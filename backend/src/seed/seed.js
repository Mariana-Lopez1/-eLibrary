const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);

require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Categoria = require('../models/Categoria');
const Libro = require('../models/Libro');
const Usuario = require('../models/Usuario');
const Prestamo = require('../models/Prestamo');

const categorias = [
  { nombre: 'Novela', descripcion: 'Libros de narrativa' },
  { nombre: 'Ciencia ficción', descripcion: 'Historias del futuro y la tecnología' },
  { nombre: 'Historia', descripcion: 'Libros de historia y sociedad' },
  { nombre: 'Ciencia y tecnología', descripcion: 'Divulgación científica y programación' },
  { nombre: 'Infantil y juvenil', descripcion: 'Lecturas para niños y jóvenes' },
];

// título, autor, año, categoría, ejemplares totales, ejemplares disponibles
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

// Usuarios de prueba (la contraseña se cifra aquí, una sola vez)
const usuariosDemo = [
  { nombre: 'Usuario Demo', correo: 'demo@elibrary.com', password: 'demo1234' },
  { nombre: 'Lector Ejemplo', correo: 'lector@elibrary.com', password: 'lector1234' },
];

const dias = (n) => new Date(Date.now() + n * 24 * 60 * 60 * 1000);

// título, índice del usuario, días del préstamo, días del límite, días de devolución (null si no se ha devuelto)
const prestamos = [
  ['Cien años de soledad', 0, -3, 4, null],
  ['Dune', 0, -2, 5, null],
  ['Dune', 1, -20, -6, null], // vencido: la fecha límite ya pasó
  ['Pedro Páramo', 1, -1, 6, null],
  ['El principito', 0, -15, -1, -3], // ya devuelto
  ['Fahrenheit 451', 1, -4, 3, null],
];
// ISBN reales, solo para buscar la portada en Open Library
const portadas = {
  'Cien años de soledad': '9780060883287',
  'El amor en los tiempos del cólera': '9780307389732',
  'Pedro Páramo': '9780802133908',
  'La casa de los espíritus': '9781501117015',
  'Don Quijote de la Mancha': '9780060934347',
  'Fundación': '9780553293357',
  'Dune': '9780441013593',
  '1984': '9780451524935',
  'Fahrenheit 451': '9781451673319',
  'Sapiens': '9780062316097',
  'Armas, gérmenes y acero': '9780393317558',
  'El laberinto de la soledad': '9780802150424',
  'Breve historia del tiempo': '9780553380163',
  'Código limpio': '9780132350884',
  'Cosmos': '9780345539434',
  'El principito': '9780156012195',
  'Matilda': '9780142410370',
  'Harry Potter y la piedra filosofal': '9780590353427',
};

const urlPortada = (titulo) =>
  portadas[titulo]
    ? `https://covers.openlibrary.org/b/isbn/${portadas[titulo]}-L.jpg?default=false`
    : '';

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Conectado a MongoDB');

  // Se limpian libros, categorías y préstamos para poder correr el seed varias veces.
  // Los usuarios NO se borran: así no se pierden las cuentas que ya se registraron.
  await Prestamo.deleteMany({});
  await Libro.deleteMany({});
  await Categoria.deleteMany({});

  const categoriasCreadas = await Categoria.insertMany(categorias);
  const idPorNombre = {};
  categoriasCreadas.forEach((c) => {
    idPorNombre[c.nombre] = c._id;
  });

  const documentos = libros.map(([titulo, autor, anio, categoria, totales, disponibles], i) => ({
    titulo,
    autor,
    anio,
    isbn: `978-00000${String(i + 1).padStart(5, '0')}`, // ISBN ficticios para pruebas
    categoria: idPorNombre[categoria],
    ejemplaresTotales: totales,
    ejemplaresDisponibles: disponibles,
    imagen: urlPortada(titulo),
  }));
  const librosCreados = await Libro.insertMany(documentos);

  // Usuarios de prueba: se crean solo si no existen
  const usuarios = [];
  for (const u of usuariosDemo) {
    let usuario = await Usuario.findOne({ correo: u.correo });
    if (!usuario) {
      usuario = await Usuario.create({
        nombre: u.nombre,
        correo: u.correo,
        password: await bcrypt.hash(u.password, 10),
      });
    }
    usuarios.push(usuario);
  }

  const libroPorTitulo = {};
  librosCreados.forEach((l) => {
    libroPorTitulo[l.titulo] = l;
  });

  const prestamosDocs = prestamos.map(([titulo, iUsuario, dPrestamo, dLimite, dDevolucion]) => ({
    libro: libroPorTitulo[titulo]._id,
    usuario: usuarios[iUsuario]._id,
    fechaPrestamo: dias(dPrestamo),
    fechaLimite: dias(dLimite),
    fechaDevolucion: dDevolucion === null ? null : dias(dDevolucion),
    estado: dDevolucion === null ? 'activo' : 'devuelto',
  }));
  await Prestamo.insertMany(prestamosDocs);

  // Los libros con préstamos pendientes quedan con ejemplares disponibles coherentes
  for (const libro of librosCreados) {
    const tienePrestamos = prestamosDocs.some((p) => String(p.libro) === String(libro._id));
    if (!tienePrestamos) continue;
    const pendientes = prestamosDocs.filter(
      (p) => String(p.libro) === String(libro._id) && p.estado === 'activo'
    ).length;
    libro.ejemplaresDisponibles = libro.ejemplaresTotales - pendientes;
    await libro.save();
  }

  console.log(
    `Se cargaron ${categoriasCreadas.length} categorías, ${documentos.length} libros y ${prestamosDocs.length} préstamos`
  );
  console.log('Usuario de prueba: demo@elibrary.com / demo1234');
}

seed()
  .catch((error) => {
    console.error('Error en el seed:', error.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());