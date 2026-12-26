/* =========================================================================
   SEGUNDAS DIVISIONES SUDAMERICANAS — 2025/26
   Primera Nacional argentina (selección de 20 de los clubes más conocidos)
   y Brasileirão Série B.
   ========================================================================= */
window.LEAGUES = window.LEAGUES || {};

window.LEAGUES.argentina2 = {
  id: 'argentina2', name: 'Primera Nacional', country: 'Argentina', tier: 2, ucl: 2, rel: 4, single: true,
  pool: 'latam', squadSize: 17, teams: [
    { n: 'Agropecuario', s: 'AGR', c1: '#00A94F', c2: '#FFFFFF', str: 59, p: [
       ['Luciano Acosta', 'GK', 59, 22], ['Enzo Aguirre', 'RB', 58, 23], ['Gustavo Areco', 'CB', 61, 26],
       ['Jorge Cabello', 'CB', 59, 23], ['Juan Martín Ginzo', 'LB', 59, 24], ['Braian Aranda', 'DM', 58, 23],
       ['Marcos Benítez', 'CM', 62, 25], ['Fabián Henríquez', 'AM', 57, 31], ['Brian Blando', 'RW', 58, 31],
       ['Franco Coronel', 'ST', 61, 33], ['Alejandro Gagliardi', 'LW', 58, 37], ['Alejo Medina', 'GK', 57, 23],
       ['Milton Leyendeker', 'CB', 53, 28], ['Matías Molina', 'LB', 57, 33], ['Damián Lemos', 'CM', 55, 37],
       ['Alejandro Melo', 'RW', 54, 30], ['Francisco Ruiz', 'ST', 55, 22], ['Milton Ramos', 'CB', 53, 32],
       ['Juan Pablo Noce', 'GK', 53, 29], ['Germán Salort', 'GK', 51, 38], ['Facundo Sánchez', 'DM', 46, 23],
       ['Juan Ignacio Sills', 'CB', 55, 39]
     ] },
    {
      n: 'Aldosivi', s: 'ALD', c1: '#00A94F', c2: '#FFE600', p: [
       ['Sebastián Moyano', 'GK', 65, 34], ['Rodrigo González', 'RB', 62, 25], ['Néstor Breitenbruch', 'CB', 64, 29],
       ['Gonzalo Mottes', 'CB', 64, 27], ['Ignacio Guerrico', 'LB', 65, 26], ['Marcelo Esponda', 'DM', 60, 22],
       ['Tobías Leiva', 'CM', 61, 21], ['Justo Giani', 'AM', 65, 26], ['Agustín Palavecino', 'RW', 62, 22],
       ['Franco Rami', 'ST', 61, 22], ['Ayrton Preciado', 'LW', 63, 30], ['Jorge Carranza', 'GK', 64, 44],
       ['Yonathan Cabral', 'CB', 61, 33], ['Fernando Román', 'LB', 60, 26], ['Federico Gino', 'CM', 61, 32],
       ['Lautaro Chávez', 'AM', 59, 24], ['Tobías Cervera', 'ST', 59, 22], ['Matías García', 'LW', 62, 33]
     ]
    },
    { n: 'All Boys', s: 'ALLB', c1: '#FFFFFF', c2: '#000000', str: 61, p: [
       ['Nicolás Carrizo', 'GK', 59, 35], ['Felipe Coronel', 'RB', 60, 25], ['Maximiliano Coronel', 'CB', 63, 37],
       ['Yago De Vito', 'CB', 63, 25], ['Hernán Grana', 'LB', 63, 41], ['Nicolás Barrientos', 'DM', 60, 31],
       ['Santiago Cáceres', 'CM', 61, 22], ['Thiago Calone', 'AM', 61, 25], ['Santiago Apa', 'RW', 61, 26],
       ['Claudio Campostrini', 'ST', 60, 27], ['Lucas Cano', 'LW', 66, 31], ['Juan Pablo Noce', 'GK', 58, 29],
       ['Emiliano Purita', 'CB', 58, 29], ['Franco Quiroz', 'LB', 56, 28], ['Lionel Jara', 'CM', 59, 20],
       ['Ulices Delgado', 'RW', 57, 24], ['Bruno Medina', 'ST', 60, 27], ['Alejo Rodríguez', 'CB', 60, 25],
       ['Román Colo', 'GK', 56, 18], ['Alejo Tabares', 'CB', 62, 25], ['Iván Zafarana', 'CB', 57, 31],
       ['Luciano Leguizamón', 'CM', 54, 19]
     ] },
    { n: 'Almirante Brown', s: 'ALMB', c1: '#FFE500', c2: '#000000', str: 60, p: [
       ['Vittorio Fenocchio', 'GK', 58, 26], ['Ulises Abreliano', 'RB', 60, 28], ['Natan Acosta', 'CB', 60, 23],
       ['Gerardo Alegre Rojas', 'CB', 60, 27], ['Enzo Cardozo', 'LB', 60, 21], ['Joaquín Borja Velázquez', 'DM', 61, 24],
       ['Bruno Cenci', 'CM', 58, 23], ['Lautaro Elías', 'AM', 61, 22], ['Tomás Almada', 'RW', 60, 24],
       ['Matías Belloso', 'ST', 61, 26], ['Adrián Davalos', 'LW', 58, 22], ['Bruno Galván', 'GK', 55, 32],
       ['Agustín Dattola', 'CB', 56, 27], ['Jonatan Goya', 'LB', 58, 37], ['Leonardo Escalante', 'CM', 56, 26],
       ['Gonzalo Flores', 'RW', 55, 26], ['Facundo García', 'ST', 58, 21], ['Nahuel Iribarren', 'CB', 55, 38],
       ['Ramiro Martínez', 'GK', 54, 35], ['Facundo Lima', 'DM', 52, 20], ['Matías Pérez Acuña', 'CB', 54, 32],
       ['Patricio Pizarro', 'CB', 53, 26]
     ] },
    { n: 'Arsenal de Sarandí', s: 'ARS', c1: '#7EC0EE', c2: '#E30613', str: 63, p: [
       ['Julián Lobelos', 'GK', 60, 27], ['Nicolás Brienzo', 'RB', 59, 28], ['Rodrigo Delvalle', 'CB', 59, 25],
       ['Iván Cabrera', 'CB', 63, 23], ['Ramiro Cáceres', 'LB', 62, 21], ['Alexis Vega', 'DM', 75, 33],
       ['Joaquín Ochoa', 'CM', 62, 30], ['Luciano Miño', 'AM', 63, 21], ['Uriel La Roza', 'RW', 60, 21],
       ['Luca Duarte', 'ST', 62, 21], ['Dylan Cabral', 'LW', 63, 20], ['Federico Mekbel', 'GK', 56, 22],
       ['Thiago Schiavulli', 'DM', 58, 23], ['Iván Peralta', 'LB', 58, 24], ['Talo Colletta', 'CM', 57, 23],
       ['Matías Sosa', 'RW', 58, 25], ['Julián Ledesma', 'ST', 56, 21]
     ] },
    { n: 'Atlanta', s: 'ATL', c1: '#FFE500', c2: '#0068B4', str: 59, p: [
       ['Lautaro López Kaleniuk', 'GK', 58, 25], ['Dylan Argüello', 'RB', 59, 22], ['Lucas Carbone', 'CB', 58, 20],
       ['Rodrigo Sosa', 'CB', 57, 32], ['Martin Garcia', 'LB', 60, 35], ['Federico Alvarez', 'DM', 58, 25],
       ['Kevin Benítez', 'CM', 58, 24], ['Federico Bisanz', 'AM', 58, 25], ['L A', 'RW', 58, 27],
       ['Frank Bogado', 'ST', 60, 20], ['Ignacio Rodriguez', 'LW', 62, 23], ['Rocco Pasquale', 'GK', 52, 21],
       ['Leonardo Flores', 'CB', 64, 29], ['José Gómez', 'LB', 54, 26], ['Javier Ostachuk', 'CM', 51, 26],
       ['Alejandro Quintana', 'RW', 67, 25], ['Federico Castro', 'ST', 52, 26], ['Román Herrera', 'CB', 53, 21],
       ['Francisco Rago', 'GK', 51, 38], ['Rodrigo Moreira', 'CB', 52, 30], ['Tomás Rojas', 'DM', 50, 24],
       ['Leonel Galeano', 'CB', 63, 21]
     ] },
    { n: 'Chacarita Juniors', s: 'CHA', c1: '#E30613', c2: '#000000', str: 61, p: [
       ['Enrique Bologna', 'GK', 66, 44], ['Santiago Acosta', 'RB', 61, 21], ['André Maldonado', 'CB', 61, 19],
       ['Nicolás Cháves', 'CB', 59, 25], ['Milton Leyendeker', 'LB', 61, 28], ['Miguel Mellado', 'DM', 59, 33],
       ['Ricardo Blanco', 'CM', 58, 36], ['Federico Bravo', 'AM', 63, 33], ['Santiago Apa', 'RW', 60, 26],
       ['Lucas Brochero', 'ST', 61, 27], ['Leandro Ciccolini', 'LW', 60, 31], ['Sebastián Anchoverri', 'GK', 57, 35],
       ['Julián Velazquez', 'DM', 54, 36], ['Nicolas Pantaleone', 'LB', 57, 33], ['Valentín Chocobar', 'CM', 54, 22],
       ['Ramiro Costa', 'RW', 54, 34], ['Exequiel Gerez', 'ST', 55, 21], ['Brian Calderara', 'CB', 63, 28],
       ['Federico Losas', 'GK', 55, 24], ['Gastón Fernández', 'GK', 54, 26], ['Tomás Migliore', 'CB', 55, 22],
       ['Ezequiel Moya', 'CB', 55, 21]
     ] },
    { n: 'Cipolletti', s: 'CIP', c1: '#C8102E', c2: '#FFFFFF', str: 57, p: [] },
    { n: 'Colón', s: 'COL', c1: '#E30613', c2: '#000000', str: 64, p: [
       ['Marcos Díaz', 'GK', 63, 25], ['Guillermo Ortíz', 'RB', 63, 31], ['Facundo Castet', 'CB', 62, 33],
       ['Gonzalo Bettini', 'CB', 65, 29], ['Brian Negro', 'LB', 64, 24], ['Zahir Yunis', 'DM', 66, 25],
       ['Nicolás Talpone', 'CM', 63, 22], ['Federico Jourdan', 'AM', 64, 24], ['Genaro Rossi', 'RW', 61, 22],
       ['Jorge Sanguina', 'ST', 63, 30], ['José Barreto', 'LW', 65, 31], ['Tomás Giménez', 'GK', 61, 27],
       ['Facundo Sánchez', 'CB', 47, 19], ['Oscar Garrido', 'LB', 62, 21], ['Christian Bernardi', 'CM', 60, 25],
       ['Matías Córdoba', 'RW', 61, 20], ['Iván Ojeda', 'ST', 62, 26], ['Lucas Picech', 'CB', 60, 29],
       ['Ignacio Lago', 'CM', 60, 31], ['Agustín Giménez', 'CM', 57, 21], ['Facundo Taborda', 'CM', 57, 32],
       ['Joel Soñora', 'CM', 58, 27]
     ] },
    { n: 'Defensores de Belgrano', s: 'DEFB', c1: '#000000', c2: '#FFE500', str: 57, p: [
       ['Lautaro Daus', 'GK', 57, 22], ['Lorenzo Cores', 'RB', 59, 22], ['Luciano Correa', 'CB', 59, 24],
       ['Gonzalo Gamarra', 'CB', 59, 29], ['Agustín Massaccesi', 'LB', 55, 24], ['Agustín Benítez', 'DM', 55, 27],
       ['Nicolás Borsotti', 'CM', 58, 21], ['Juan De Tomasso', 'AM', 57, 33], ['Ezequiel Aguirre', 'RW', 57, 34],
       ['Enzo González', 'ST', 56, 26], ['Matías Gómez', 'LW', 56, 19], ['Alejandro Medina', 'GK', 52, 40],
       ['Gustavo Mendoza', 'CB', 54, 31], ['Fernando Rodríguez', 'LB', 55, 26], ['Brian Gómez', 'CM', 54, 32],
       ['Facundo Pons', 'RW', 56, 31], ['Gianluca Pugliese', 'ST', 54, 29], ['Bautista González', 'CB', 54, 26],
       ['Nicolás Nocetti', 'GK', 52, 26], ['Luciano Peraggini', 'GK', 51, 24], ['Ignacio Gutiérrez', 'CM', 50, 24],
       ['Simón Herrera', 'CM', 49, 22]
     ] },
    { n: 'Deportivo Maipú', s: 'MAI', c1: '#0068B4', c2: '#FFFFFF', str: 60, p: [
       ['Nahuel Galardi', 'GK', 61, 24], ['Arón Agüero', 'RB', 56, 24], ['Luciano Arnijas', 'CB', 60, 23],
       ['Marco Campagnaro', 'CB', 56, 23], ['Lucas Faggioli', 'LB', 57, 29], ['Nicolás Fernández', 'DM', 70, 24],
       ['Juan Cruz Arno', 'CM', 57, 22], ['Mirko Bonfigli', 'AM', 61, 22], ['Pío Bonacci', 'RW', 60, 28],
       ['Agustín Gaitán', 'ST', 59, 21], ['Agustín Páez', 'LW', 60, 22], ['Ignacio Pietrobono', 'GK', 57, 35],
       ['Emiliano Ozuna', 'CB', 53, 30], ['Álvaro Páez', 'LB', 54, 21], ['Agustín Bustinduy', 'CM', 56, 21],
       ['Franco Saccone', 'RW', 55, 25], ['Juan Manuel Sánchez', 'ST', 54, 22], ['Luciano Paredes', 'CB', 52, 24],
       ['Santiago Paulini', 'CB', 53, 24], ['Lucas Vallejo', 'CB', 50, 26], ['Mauro Chacón', 'CM', 51, 19],
       ['Marcelo Eggel', 'CM', 52, 27]
     ] },
    { n: 'Deportivo Morón', s: 'MOR', c1: '#E30613', c2: '#FFFFFF', str: 62, p: [
       ['Federico Díaz', 'GK', 58, 34], ['Mariano Bíttolo', 'RB', 61, 36], ['Joaquín Livera', 'CB', 59, 27],
       ['Leonel Ramírez', 'CB', 61, 22], ['Máximo Murcia', 'LB', 63, 20], ['Mauro Burruchaga', 'DM', 62, 28],
       ['Emiliano Franco', 'CM', 63, 32], ['Gastón González', 'AM', 66, 38], ['Elías Contreras', 'RW', 61, 29],
       ['Maximiliano Badur', 'ST', 60, 21], ['Enzo Cabrera', 'LW', 63, 19], ['Julio Salvá', 'GK', 58, 39],
       ['Ramiro Montenegro', 'CB', 56, 19], ['Tiago Cobo', 'LB', 59, 20], ['Valentino Huertas', 'CM', 59, 19],
       ['Juan Cruz Esquivel', 'RW', 58, 26], ['Franco Fagúndez', 'ST', 57, 28], ['Iván Vaquero', 'CB', 55, 23],
       ['Máximo Casalnuovo', 'GK', 56, 19], ['Joaquin Mancuso', 'GK', 53, 20], ['Francisco Flores', 'DM', 53, 24],
       ['Braian Salvareschi', 'CB', 53, 27]
     ] },
    { n: 'Estudiantes de Río Cuarto', s: 'ERC', c1: '#FFFFFF', c2: '#0068B4', str: 62, p: [
       ['Lucas Bruera', 'GK', 65, 29], ['Gonzalo Maffini', 'RB', 61, 33], ['Valentín Fenoglio', 'CB', 59, 23],
       ['Juan Antonini', 'CB', 57, 27], ['Gonzalo González', 'LB', 61, 23], ['Alejandro Cabrera', 'DM', 61, 34],
       ['Siro Rosané', 'CM', 64, 26], ['Tomás González', 'AM', 61, 28], ['Lucas González', 'RW', 68, 29],
       ['Javier Ferreira', 'ST', 59, 34], ['Martín Garnerone', 'LW', 58, 28], ['Francisco Gualtieri', 'GK', 55, 23],
       ['Matías Ruiz Díaz', 'CB', 57, 30], ['Fernando Rodríguez', 'LB', 58, 26], ['Francisco Romero', 'CM', 53, 27],
       ['Yeison Moreno', 'RW', 53, 29], ['Mauro Valiente', 'ST', 55, 26], ['Facundo Cobos', 'CB', 55, 33],
       ['Agustín Lastra', 'GK', 60, 25], ['Sergio Ojeda', 'DM', 53, 34], ['Matías Valenti', 'CB', 63, 24],
       ['Raúl Lozano', 'CB', 66, 29]
     ] },
    { n: 'Excursionistas', s: 'EXC', c1: '#FFFFFF', c2: '#00A94F', str: 58, p: [
       ['Nahuel Cajal', 'GK', 60, 29], ['Francisco Abre', 'RB', 59, 29], ['Rodrigo Arciero', 'CB', 58, 33],
       ['Luciano Balbi', 'CB', 59, 37], ['Matías Cahais', 'LB', 57, 39], ['Nicolás Damiolini', 'DM', 57, 23],
       ['Matías David', 'CM', 57, 26], ['Facundo Ferraro Costa', 'AM', 57, 25], ['Julián Alveira', 'RW', 57, 23],
       ['Mateo Cardozo', 'ST', 56, 23], ['Alexis González', 'LW', 58, 22], ['Matías Escobar Marín', 'GK', 53, 23],
       ['Horacio Igarzábal', 'CB', 55, 26], ['Ignacio Maizares', 'LB', 56, 24], ['Tobías García', 'CM', 53, 22],
       ['Sergio González', 'RW', 67, 24], ['Matías Martínez', 'ST', 55, 30], ['Nicolás Mosca', 'CB', 57, 23],
       ['Francisco Vergara', 'GK', 54, 25], ['Lucas Mulazzi', 'CB', 54, 27], ['Thiago Schiavulli', 'CB', 51, 23],
       ['Miguel López', 'CM', 51, 38]
     ] },
    { n: 'Ferro Carril Oeste', s: 'FER', c1: '#00A94F', c2: '#FFFFFF', str: 63, p: [
       ['Fernando Monetti', 'GK', 61, 37], ['Misael Tarón', 'RB', 62, 26], ['Federico Tévez', 'CB', 62, 27],
       ['Gustavo Canto', 'CB', 64, 32], ['Nazareno Kihm', 'LB', 64, 21], ['Tiago Esidín', 'DM', 65, 20],
       ['Santiago García', 'CM', 65, 24], ['Gino Olguín', 'AM', 61, 26], ['Franco García', 'RW', 63, 28],
       ['Agustín Lucero', 'ST', 65, 22], ['Lautaro Parisi', 'LW', 62, 32], ['Lucas Ruiz', 'GK', 58, 24],
       ['Juan Orellana', 'CB', 58, 29], ['Leandro Peña Biafore', 'LB', 60, 23], ['Felipe Obradovich', 'CM', 57, 20],
       ['Jonathan Menéndez', 'RW', 69, 32], ['Ángel González', 'ST', 57, 32], ['Sebastián Corda', 'CB', 60, 31],
       ['Alfonso Álvarez', 'GK', 59, 19], ['Fernando Torrent', 'CB', 58, 35], ['Matías Zubowicz', 'DM', 56, 23],
       ['Matías Pandiella', 'CB', 57, 20]
     ] },
    { n: 'Gimnasia de Jujuy', s: 'GIMJ', c1: '#FFFFFF', c2: '#0068B4', str: 62, p: [
       ['Milton Álvarez', 'GK', 60, 37], ['Román Barreto', 'RB', 62, 26], ['Franco Camargo', 'CB', 63, 26],
       ['Guillermo Cosaro', 'CB', 62, 37], ['Nicolás Dematei', 'LB', 64, 39], ['Leandro Barro', 'DM', 61, 23],
       ['Santiago Camacho', 'CM', 60, 29], ['Juan Pablo Córdoba', 'AM', 61, 23], ['Maximiliano Casa', 'RW', 64, 33],
       ['Gustavo Fernández', 'ST', 62, 36], ['Daniel Juárez', 'LW', 63, 25], ['Sebastián Anchoverri', 'GK', 60, 35],
       ['Emiliano Endrizzi', 'CB', 57, 32], ['Diego López', 'LB', 78, 34], ['Fernando Duré', 'CM', 59, 30],
       ['Cristian Menéndez', 'RW', 57, 38], ['Jeremías Perales', 'ST', 60, 26], ['Bruno Palazzo', 'CB', 57, 26],
       ['Gonzalo Gómez', 'GK', 57, 40], ['Sebastián Sánchez', 'DM', 55, 38], ['Joaquín Vaquero', 'CB', 58, 23],
       ['Joaquín Varela', 'CB', 58, 29]
     ] },
    { n: 'Patronato', s: 'PAT', c1: '#E30613', c2: '#000000', str: 60, p: [
       ['Matías Caballero', 'GK', 57, 22], ['Facundo Díaz', 'RB', 60, 25], ['Gabriel Díaz', 'CB', 61, 23],
       ['Fernando Evangelista', 'CB', 58, 35], ['Nahuel Génez', 'LB', 62, 23], ['Agustín Araujo', 'DM', 59, 27],
       ['Juan Barinaga', 'CM', 67, 26], ['Benjamín Bravo', 'AM', 60, 23], ['Tomás Attis', 'RW', 59, 27],
       ['Joaquín Barolín', 'ST', 60, 23], ['Ignacio Giacinti', 'LW', 60, 27], ['Román Peralta', 'GK', 54, 22],
       ['Francisco Lencinas', 'CB', 54, 18], ['Franco Meritello', 'LB', 56, 30], ['Federico Bravo', 'CM', 58, 33],
       ['Renzo Reynaga', 'RW', 54, 27], ['Hernán Rivero', 'ST', 56, 34], ['Fernando Moreyra', 'CB', 56, 36],
       ['Franco Rivasseau', 'GK', 52, 28], ['Alan Sosa', 'GK', 60, 30], ['Santiago Piccioni', 'DM', 52, 23],
       ['Juan Salas', 'CB', 52, 27]
     ] },
    { n: 'Quilmes', s: 'QUI', c1: '#FFFFFF', c2: '#0068B4', str: 63, p: [
       ['Joaquín Canadell', 'GK', 62, 23], ['Agustín Amicone', 'RB', 61, 22], ['Agustín Bindella', 'CB', 63, 25],
       ['Nicolás Colazo', 'CB', 63, 36], ['Lautaro Closter', 'LB', 61, 18], ['Agustín Bolívar', 'DM', 65, 30],
       ['Tiago Marghetich', 'CM', 64, 21], ['Ramiro Martínez', 'AM', 60, 23], ['Axel Batista', 'RW', 63, 24],
       ['Pío Bonacci', 'ST', 65, 28], ['Jano Coronel', 'LW', 60, 22], ['Esteban Glellel', 'GK', 57, 27],
       ['Ariel Kippes', 'CB', 58, 32], ['Ignacio Lescano', 'LB', 61, 20], ['Gonzalo Vega', 'CM', 56, 19],
       ['Mauro Fernández', 'RW', 60, 37], ['Agustín Lavezzi', 'ST', 60, 30], ['Santiago Luna', 'CB', 59, 21],
       ['Gonzalo Marinelli', 'GK', 67, 37], ['Joaquín Novillo', 'DM', 55, 28], ['Agustín Ortega', 'CB', 57, 21],
       ['Thomas Ortega', 'CB', 64, 26]
     ] },
    { n: 'San Martín de Formosa', s: 'SMF', c1: '#E30613', c2: '#000000', str: 58, p: [
       ['Kevin Humeler', 'GK', 57, 29], ['Adrián González', 'RB', 57, 31], ['Dylan Leiva', 'CB', 60, 30],
       ['Nicolás Brienzo', 'CB', 56, 28], ['Maximiliano Denis', 'LB', 58, 27], ['Fabricio Illanes', 'DM', 58, 30],
       ['Ricardo Tapia', 'CM', 58, 38], ['Gervasio Núñez', 'AM', 61, 38], ['Mauro Siergiejuk', 'RW', 61, 29],
       ['Favio Durán', 'ST', 56, 31], ['Brian Peralta', 'LW', 59, 30], ['Facundo Tavoliere', 'GK', 55, 33],
       ['Lucas Bazán', 'CB', 56, 31], ['Blas Finardi', 'LB', 57, 23], ['Marcelo Bobadilla', 'CM', 57, 31],
       ['Santiago Ibañez', 'RW', 56, 31], ['Guillermo Bassi', 'ST', 54, 27], ['Lucas Amud', 'CB', 56, 25],
       ['Óscar Maidana', 'GK', 51, 26], ['Agustín Griego', 'CB', 53, 31], ['Iván Suárez', 'DM', 50, 30],
       ['Rolando Serrano', 'CB', 51, 37]
     ] },
    { n: 'San Martín de Tucumán', s: 'SMT', c1: '#E30613', c2: '#FFFFFF', str: 63, p: [
       ['Juan Jaime', 'GK', 64, 28], ['Rodrigo Ayala', 'RB', 61, 32], ['Nicolás Ferreyra', 'CB', 64, 33],
       ['Nahuel Gallardo', 'CB', 64, 28], ['Alejandro Galván', 'LB', 61, 25], ['Santiago Briñone', 'DM', 65, 30],
       ['Gabriel Carabajal', 'CM', 60, 35], ['Nicolás Castro', 'AM', 65, 36], ['Luca Arfaras', 'RW', 62, 20],
       ['Bruno Cabrera', 'ST', 60, 23], ['Diego Diellos', 'LW', 63, 33], ['Nahuel Manganelli', 'GK', 58, 25],
       ['Ezequiel Parnisari', 'CB', 59, 36], ['Guillermo Rodríguez', 'LB', 61, 24], ['Alan Cisnero', 'CM', 58, 22],
       ['Nicolás Moreno', 'RW', 57, 25], ['Lautaro Ovando', 'ST', 59, 23], ['Víctor Salazar', 'CB', 60, 33],
       ['Darío Sand', 'GK', 55, 38], ['Matías García', 'CM', 66, 35], ['Matías Ignacio García', 'CM', 55, 31],
       ['Agustín Graneros', 'CM', 55, 25]
     ] },
    { n: 'Temperley', s: 'TEM', c1: '#0068B4', c2: '#FFFFFF', str: 59, p: [
       ['Jordan Palomino', 'GK', 57, 22], ['Alejandro Medina', 'RB', 59, 27], ['Daniel Arenas', 'CB', 59, 24],
       ['Carlos Paredes', 'CB', 60, 27], ['Jonathan Valderrama', 'LB', 59, 24], ['Rodrigo Eduardo', 'DM', 58, 33],
       ['Edson Ticona', 'CM', 59, 21], ['Alejandro Márquez', 'AM', 59, 30], ['Andrés Martínez', 'RW', 60, 31],
       ['Nelson Peña', 'ST', 57, 30], ['Miguel Aedo', 'LW', 60, 32], ['Fabricio Cayro', 'GK', 55, 27],
       ['Fabián Ortiz', 'CB', 52, 31], ['Ayrton Delgado', 'LB', 51, 25], ['Carlos Valdivia', 'CM', 51, 30],
       ['Luis Reynoso', 'RW', 54, 28], ['Andrew Chávez', 'ST', 54, 25], ['Arturo Ruiz', 'CB', 53, 33],
       ['Óscar del Carpio', 'CM', 49, 31], ['Juan Delgado', 'CM', 54, 20], ['Gustavo Velarde', 'CM', 50, 32],
       ['Christian del Carpio', 'CM', 49, 26]
     ] }
  ,
    { n: 'Almagro', s: 'ALM', c1: '#0057B8', c2: '#FFFFFF', str: 58, p: [
       ['Leonel Barrionuevo', 'GK', 57, 25], ['Lautaro Busto', 'RB', 56, 22], ['Leandro Figueredo', 'CB', 57, 23],
       ['Mariano Gancedo', 'CB', 61, 28], ['Martín García', 'LB', 59, 28], ['Tomás Castro Ponce', 'DM', 57, 25],
       ['Ariel Cháves', 'CM', 59, 34], ['Lauro Gamba', 'AM', 60, 26], ['Lucas Baldunciel', 'RW', 57, 34],
       ['Renzo Conechny', 'ST', 60, 25], ['Patricio Cucchi', 'LW', 57, 33], ['Emiliano González', 'GK', 54, 28],
       ['Gianfranco Joannaz', 'CB', 55, 22], ['Nahuel Kramer', 'LB', 54, 22], ['Ángel González', 'CM', 55, 32],
       ['Nazareno Diósquez', 'RW', 54, 25], ['Tiziano Dornell', 'ST', 54, 21], ['Marcos Pinto', 'CB', 52, 32],
       ['Christian Limousin', 'GK', 51, 35], ['Laureano Puñet', 'CB', 53, 27], ['Aldo Rimbelitti', 'CB', 51, 22],
       ['Ramiro Ríos', 'DM', 50, 31]
     ] },
    { n: 'Atlético de Rafaela', s: 'RAF', c1: '#87CEEB', c2: '#FFFFFF', str: 60, p: [
       ['Joaquín Baldo', 'GK', 59, 20], ['Mateo Aimar', 'RB', 62, 20], ['Gabriel Fernández', 'CB', 61, 33],
       ['Julián Fuyana', 'CB', 62, 22], ['Matías Martínez', 'LB', 62, 26], ['Facundo Affranchino', 'DM', 59, 36],
       ['Luciano Biolatto', 'CM', 59, 22], ['Joel Bonifacio', 'AM', 59, 20], ['Lucas Albertengo', 'RW', 60, 35],
       ['Agustín Alfano', 'ST', 60, 25], ['Gino Alessio', 'LW', 62, 23], ['Mayco Bergia', 'GK', 56, 25],
       ['Lisandro Morales', 'CB', 58, 22], ['Santiago Peralta', 'LB', 55, 22], ['Juan Capurro', 'CM', 59, 32],
       ['Derlis Aquino', 'RW', 56, 26], ['Matías Castro', 'ST', 57, 35], ['Alexander Ponce', 'CB', 56, 24],
       ['Emanuel Bilbao', 'GK', 53, 37], ['Fernando Ponce', 'DM', 54, 34], ['Roque Ramírez', 'CB', 54, 27],
       ['Joaquín Stizza', 'CB', 55, 23]
     ] },
    { n: 'Central Norte', s: 'CNO', c1: '#000000', c2: '#E30613', str: 58, p: [
       ['Fabricio Hass', 'GK', 56, 28], ['Mauricio Rosales', 'RB', 57, 34], ['Maximiliano Padilla', 'CB', 59, 32],
       ['Arián Pucheta', 'CB', 56, 31], ['Agustín Aleo', 'LB', 60, 28], ['Matías Villarreal', 'DM', 58, 34],
       ['Joaquín Mateo', 'CM', 55, 29], ['Maximiliano Ribero', 'AM', 60, 29], ['Julián López', 'RW', 67, 29],
       ['Francisco Borda', 'ST', 57, 25], ['Franco Vedoya', 'LW', 55, 25], ['Enzo Vázquez', 'GK', 56, 26],
       ['Pedro Sanz', 'CB', 51, 26], ['Elías Calderón', 'LB', 51, 25], ['Gianluca Mancuso', 'CM', 52, 28],
       ['Kevin Isa Luna', 'RW', 52, 25], ['Tiago Taobas', 'ST', 51, 21], ['Leonardo Felissia', 'CB', 54, 25],
       ['Tobías Pantoja', 'GK', 51, 20], ['Agustín Lamosa', 'CB', 52, 25], ['Gonzalo Castilla', 'DM', 50, 23],
       ['Joaquín Vaquero', 'CB', 52, 23]
     ] },
    { n: 'Chaco For Ever', s: 'CFE', c1: '#000000', c2: '#E30613', str: 57, p: [
       ['Gastón Canuto', 'GK', 56, 38], ['Gino Barbieri', 'RB', 56, 27], ['Ramiro Fernández', 'CB', 55, 31],
       ['Jonathan Fleita', 'CB', 60, 31], ['Alan Luque', 'LB', 56, 27], ['Juan Manuel Carrizo', 'DM', 57, 26],
       ['Tiago Chamorro', 'CM', 57, 21], ['Matías Ferrari', 'AM', 57, 30], ['Alejandro Aquino', 'RW', 59, 25],
       ['Gonzalo Cañete', 'ST', 57, 32], ['Juan Cruz Cerrudo', 'LW', 60, 22], ['Nicolás Caprio', 'GK', 55, 37],
       ['Maximiliano Romero', 'CB', 56, 31], ['Mauricio Rosales', 'LB', 55, 34], ['Brian Guerra', 'CM', 53, 30],
       ['Mateo Díaz Chaves', 'RW', 51, 23], ['Imanol Enríquez', 'ST', 53, 26], ['Mathías Silvera', 'CB', 52, 27],
       ['Leonel Garcete', 'GK', 49, 27], ['Leandro Ledesma', 'GK', 52, 32], ['David Valdéz', 'DM', 50, 33],
       ['Jorge Zules Caicedo', 'CB', 52, 35]
     ] },
    { n: 'Ciudad Bolívar', s: 'CBV', c1: '#00A94F', c2: '#FFFFFF', str: 57, p: [
       ['Agustín Rufinetti', 'GK', 57, 26], ['Ezequiel Navarro', 'RB', 57, 25], ['Agustín Paredes', 'CB', 57, 25],
       ['Elías Martínez', 'CB', 54, 32], ['Federico Peralta', 'LB', 55, 25], ['Brian Quintana', 'DM', 59, 24],
       ['Nahuel Yeri', 'CM', 57, 35], ['Arnaldo González', 'AM', 57, 37], ['Guillermo Sánchez', 'RW', 57, 31],
       ['Khalil Caraballo', 'ST', 58, 27], ['Tomás Rambert', 'LW', 56, 22], ['Enzo Álvarez', 'GK', 53, 26],
       ['Tobías Fernández', 'CB', 54, 25], ['Áxel Carrión', 'LB', 52, 22], ['Thiago Rodríguez', 'CM', 55, 22],
       ['Brian Duarte', 'RW', 52, 27], ['Lautaro Villegas', 'ST', 51, 30], ['Joel Ledesma', 'CB', 50, 23],
       ['Jorge Ruiz', 'GK', 51, 22], ['Nicolás Ihitz', 'CB', 51, 31], ['Alex Díaz', 'CM', 51, 27],
       ['Facundo Mucignat', 'CM', 49, 27]
     ] },
    { n: 'Colegiales', s: 'CGL', c1: '#FFFFFF', c2: '#000000', str: 58, p: [
       ['Santiago Coronel', 'GK', 58, 23], ['Nicolás Álvarez', 'RB', 57, 36], ['Mauricio Camargo', 'CB', 59, 24],
       ['Fernando Di Massimo', 'CB', 57, 22], ['Franco Hanashiro', 'LB', 59, 25], ['Tomás Almada', 'DM', 58, 21],
       ['Mauricio Bermejo', 'CM', 60, 25], ['Joaquín Cancio', 'AM', 56, 23], ['Lucio Castillo', 'RW', 57, 24],
       ['Iván Fernández', 'ST', 56, 25], ['Nicolás Franco', 'LW', 58, 30], ['Emilio Di Fulvio', 'GK', 53, 31],
       ['Leandro Martínez Montagnoli', 'CB', 54, 39], ['Ian Rasso', 'LB', 56, 26], ['Leonel Duarte', 'CM', 53, 26],
       ['Benjamín Giménez', 'RW', 54, 26], ['Lautaro Gordillo', 'ST', 55, 27], ['Martín Rodríguez', 'CB', 63, 28],
       ['Juan Martín Rojas', 'GK', 52, 27], ['Francisco Salerno', 'GK', 51, 25], ['Sebastián Silguero', 'DM', 53, 34],
       ['Santiago Strasorier', 'CB', 54, 26]
     ] },
    { n: 'Gimnasia y Tiro', s: 'GYT', c1: '#00A94F', c2: '#FFFFFF', str: 60, p: [
       ['Federico Abadía', 'GK', 60, 28], ['Gabriel Díaz', 'RB', 61, 37], ['Juan Galetto', 'CB', 61, 30],
       ['Manuel Guanini', 'CB', 58, 30], ['Marcelo Herrera', 'LB', 62, 34], ['Jonás Aguirre', 'DM', 61, 34],
       ['Matías Birge', 'CM', 58, 37], ['Gonzalo Bravo', 'AM', 59, 36], ['Leonel Buter', 'RW', 61, 33],
       ['Nicolás Contín', 'ST', 58, 31], ['José Méndez', 'LW', 58, 33], ['Lucas Beltrán', 'GK', 74, 24],
       ['Isaac Monti', 'CB', 56, 28], ['Lautaro Montoya', 'LB', 57, 32], ['Walter Busse', 'CM', 57, 39],
       ['Renzo Reynaga', 'RW', 56, 27], ['Fabricio Rojas', 'ST', 56, 26], ['Jeremías Rosales', 'CB', 53, 23],
       ['Federico Cosentino', 'GK', 54, 39], ['Adolfo Tallura', 'CB', 54, 39], ['Ivo Chaves', 'CM', 51, 33],
       ['Facundo Heredia', 'CM', 53, 27]
     ] },
    { n: 'Los Andes', s: 'LAN', c1: '#FFFFFF', c2: '#E30613', str: 57, p: [
       ['Marko Brey', 'GK', 60, 21], ['Lucas Barrientos', 'RB', 56, 21], ['Agustín Bellone', 'CB', 57, 33],
       ['Matías Benardoni', 'CB', 57, 23], ['Gabriel Carrasco', 'LB', 56, 29], ['Lautaro Álvarez', 'DM', 55, 22],
       ['Carlos Arce', 'CM', 59, 36], ['Marcos Brítez Ojeda', 'AM', 56, 40], ['Mauricio Asenjo', 'RW', 60, 32],
       ['Tomás Benardoni', 'ST', 57, 20], ['Enzo Díaz', 'LW', 57, 34], ['Sebastián López', 'GK', 52, 41],
       ['Emanuel Díaz', 'CB', 53, 24], ['Nazareno Fernández Colombo', 'LB', 70, 29], ['Gabriel Cañete', 'CM', 54, 27],
       ['Facundo Echevarría', 'RW', 52, 24], ['Matías González', 'ST', 62, 27], ['Brian Leizza', 'CB', 55, 26],
       ['Mariano Monllor', 'GK', 53, 37], ['Franco Rivasseau', 'GK', 51, 28], ['Francisco Marco', 'DM', 52, 23],
       ['Román Riquelme', 'CB', 52, 24]
     ] },
    { n: 'Midland', s: 'MDL', c1: '#00A94F', c2: '#FFFFFF', str: 59, p: [
       ['Mauro Leguiza', 'GK', 60, 33], ['Fernando González', 'RB', 59, 38], ['Pablo Casarico', 'CB', 61, 25],
       ['Mariano Penepil', 'CB', 58, 23], ['Leonel Gigli', 'LB', 60, 36], ['Matías Flores', 'DM', 59, 26],
       ['Maximiliano Rogoski', 'CM', 59, 32], ['Agustín Campana', 'AM', 58, 28], ['Rodrigo Cao', 'RW', 57, 25],
       ['Jeremías Perales', 'ST', 60, 26], ['Lucas Vico', 'LW', 58, 34], ['Lucas Escobar', 'GK', 56, 24],
       ['Genaro Cepeda', 'CB', 57, 25], ['Mirko Olavarría', 'LB', 54, 22], ['Valentín Gargiulo', 'CM', 57, 25],
       ['Valentino Madalón', 'RW', 55, 21], ['Santino Primante', 'ST', 63, 22], ['Pedro Castorani', 'CB', 57, 23],
       ['Santiago Garcia Rossi', 'GK', 52, 22], ['Tomás Muia', 'DM', 53, 22], ['Rodrigo Figueroa', 'CB', 54, 25],
       ['Emilio Porro', 'CB', 53, 30]
     ] },
    { n: 'Mitre', s: 'MIT', c1: '#0057B8', c2: '#FFFFFF', str: 57, p: [
       ['Luciano Jachfe', 'GK', 57, 25], ['Cristian Díaz', 'RB', 56, 37], ['Matías Godoy', 'CB', 64, 21],
       ['Julián Gómez', 'CB', 55, 24], ['Gianfranco Lillo Herdt', 'LB', 55, 27], ['Juan Alessandroni', 'DM', 55, 38],
       ['Emiliano Encina', 'CM', 55, 25], ['David Gallardo', 'AM', 57, 29], ['Vicente Barberini', 'RW', 58, 24],
       ['Juan Bonet', 'ST', 55, 28], ['Javier Martínez', 'LW', 58, 28], ['Joaquín Ledesma', 'GK', 54, 37],
       ['Francisco Manenti', 'CB', 55, 30], ['Facundo Melillán', 'LB', 50, 29], ['Ezequiel González', 'CM', 55, 25],
       ['Máximo Osés', 'RW', 54, 21], ['Agustín Ramírez', 'ST', 52, 26], ['Brian Mieres', 'CB', 54, 31],
       ['Gastón Unrein', 'GK', 51, 22], ['Mariano Penepil', 'DM', 48, 23], ['Tobías Peralta', 'CB', 50, 19],
       ['Oscar Piris', 'CB', 50, 37]
     ] },
    { n: 'Racing de Córdoba', s: 'RCO', c1: '#87CEEB', c2: '#FFFFFF', str: 58, p: [
       ['Iván Calligaris', 'GK', 54, 22], ['Martín Albarracín', 'RB', 55, 26], ['Alexis Caballero', 'CB', 55, 21],
       ['Elías Calderón', 'CB', 58, 25], ['Raúl Chamorro', 'LB', 58, 27], ['Tomás Castro', 'DM', 56, 24],
       ['Germán Díaz', 'CM', 56, 30], ['Leandro Fernández', 'AM', 68, 31], ['Pablo Chavarría', 'RW', 59, 38],
       ['Sergio Fabián González', 'ST', 57, 31], ['Alfie James', 'LW', 58, 20], ['Mauricio Maslovski', 'GK', 53, 26],
       ['Gianfranco Ferrero', 'CB', 50, 31], ['Fabrizio Ghiggia', 'LB', 51, 23], ['Matías Machado', 'CM', 52, 25],
       ['Ramiro Jara', 'RW', 54, 19], ['Sebastián Marfort', 'ST', 53, 24], ['Lucas Flores', 'CB', 54, 25],
       ['Jonathan Rougier', 'GK', 50, 39], ['Guido Pache', 'CB', 50, 22], ['Valentín Perales', 'DM', 49, 31],
       ['Martín Szumik', 'CB', 51, 22]
     ] },
    { n: 'San Telmo', s: 'STE', c1: '#000000', c2: '#FFFFFF', str: 56, p: [
       ['Joaquín Enrico', 'GK', 55, 25], ['Carlos Casas', 'RB', 55, 22], ['Lautaro César', 'CB', 57, 25],
       ["Gonzalo Dell'Aquila", 'CB', 58, 25], ['Santiago Fernández', 'LB', 52, 22], ['Franco Aguirre', 'DM', 55, 27],
       ['Marcos Astina', 'CM', 55, 30], ['Elías Brítez', 'AM', 56, 25], ['Gonzalo Aquilino', 'RW', 59, 26],
       ['Sebastián Cocimano', 'ST', 56, 26], ['Martiniano Compagnucci', 'LW', 55, 23], ['Agustín Rufinetti', 'GK', 51, 26],
       ['Santiago Formichelli', 'CB', 54, 28], ['Agustín Ojeda', 'LB', 65, 25], ['Javier Iritier', 'CM', 52, 32],
       ['Nahuel Curcio', 'RW', 51, 23], ['Cristian Núñez', 'ST', 53, 26], ['Ian Pardo', 'CB', 52, 23],
       ['Leonel Pollacchi', 'CB', 51, 23], ['Gabriel Pusula', 'CB', 51, 29], ['Rodrigo Sosa', 'CB', 49, 24],
       ['Iñaki Larthirigoyen', 'CM', 51, 22]
     ] },
    { n: 'Tristán Suárez', s: 'TSU', c1: '#FFE500', c2: '#00A94F', str: 58, p: [
       ['Joaquín Mendive', 'GK', 59, 30], ['Nicolás Fernández', 'RB', 71, 31], ['Mauricio Guzmán', 'CB', 59, 27],
       ['Matías Olguín', 'CB', 56, 25], ['Manuel Guillén', 'LB', 57, 25], ['Marcos Enrique', 'DM', 57, 27],
       ['Nicolás Del Priore', 'CM', 57, 30], ['Kevin Colli', 'AM', 56, 24], ['Sebastián Ramírez', 'RW', 55, 26],
       ['Augusto Berrondo', 'ST', 56, 26], ['Agustín Gallo', 'LW', 56, 27], ['Daniel Monllor', 'GK', 52, 42],
       ['Brian Aguilar', 'CB', 58, 23], ['Alejandro Molina', 'LB', 60, 30], ['Diego Becker', 'CM', 52, 29],
       ['Jonathan Berón', 'RW', 53, 24], ['Renzo Conechny', 'ST', 54, 25], ['Ayrton Sánchez', 'CB', 53, 26],
       ['Marcos Funes', 'GK', 51, 27], ['Joaquín Bigo', 'GK', 51, 28], ['Juan Luca Argeno', 'GK', 51, 19],
       ['Diego Mastrángelo', 'DM', 51, 24]
     ] }
  ,
    { n: 'Estudiantes de Buenos Aires', s: 'EBA', c1: '#000000', c2: '#FFFFFF', str: 61, p: [
       ['Matías Budiño', 'GK', 62, 31], ['Nicolás Barrera', 'RB', 60, 24], ['Jorge Benítez', 'CB', 61, 32],
       ['Balthazar Bernardi', 'CB', 59, 25], ['Santiago Borges', 'LB', 62, 24], ['Enzo Acosta', 'DM', 60, 30],
       ['Alejandro Benítez', 'CM', 60, 30], ['Gonzalo Berterame', 'AM', 62, 30], ['Mateo Acosta', 'RW', 61, 34],
       ['Teo Cohen', 'ST', 62, 22], ['Jorge Correa', 'LW', 62, 33], ['Iván Casco', 'GK', 54, 22],
       ['Lautaro Lusnig', 'CB', 55, 28], ['Delfor Minervino', 'LB', 53, 30], ['Santiago Briñone', 'CM', 55, 30],
       ['Felipe Gorla', 'RW', 57, 21], ['Agustín Paz', 'ST', 53, 27], ['Nicolás Ortíz', 'CB', 54, 31],
       ['Facundo Vila', 'GK', 53, 23], ['Franco Quinteros', 'DM', 51, 28], ['Hugo Silva', 'CB', 53, 34],
       ['Tomás Squie', 'CB', 55, 28]
     ] }
  ,
    {
      n: 'San Martín de San Juan', s: 'SMSJ', c1: '#00A94F', c2: '#FFFFFF', p: [
       ['Matías Borgogno', 'GK', 60, 26], ['Rodrigo Cáseres', 'RB', 59, 27], ['Alejandro Molina', 'CB', 59, 27],
       ['Luciano Recalde', 'CB', 61, 27], ['Damián Adín', 'LB', 60, 20], ['Dante Álvarez', 'DM', 62, 25],
       ['Nicolás Pelaitay', 'CM', 56, 32], ['Sebastián González', 'AM', 58, 33], ['Horacio Tijanovich', 'RW', 62, 29],
       ['Federico González', 'ST', 59, 32], ['Ezequiel Montagna', 'LW', 62, 23], ['Federico Bonansea', 'GK', 59, 27],
       ['Esteban Burgos', 'CB', 63, 33], ['Hernán Lópes', 'LB', 55, 27], ['Juan Cavallaro', 'CM', 62, 31],
       ['Ayrton Portillo', 'RW', 57, 24], ['Edwuin Pernía', 'ST', 58, 26], ['Tomás Lecanda', 'CB', 59, 23],
       ['Maximiliano Velazco', 'GK', 55, 30], ['Lucas Acosta', 'CM', 66, 30], ['Gastón Moreyra', 'CM', 54, 33],
       ['Tomás Escalante', 'CM', 60, 25]
     ]
    }
  ]
};

window.LEAGUES.brasileirao2 = {
  id: 'brasileirao2', name: 'Brasileirão Série B', country: 'Brasil', tier: 2, ucl: 4, rel: 4,
  pool: 'br', squadSize: 17, teams: [
    { n: 'América-MG', s: 'AMG', c1: '#00A94F', c2: '#FFFFFF', str: 67, p: [
       ['Matheus Mendes', 'GK', 66, 27], ['Lucão', 'RB', 67, 30], ['Pedro Barcelos', 'CB', 66, 30],
       ['Marlon', 'CB', 70, 32], ['Rafa Barcelos', 'LB', 66, 22], ['Felipe Amaral', 'DM', 68, 23],
       ['Kauã Diniz', 'CM', 68, 22], ['Miquéias', 'AM', 68, 25], ['Willian Bigode', 'RW', 64, 40],
       ['Adyson', 'ST', 68, 21], ['Figueiredo', 'LW', 66, 25], ['Jori', 'GK', 62, 30],
       ['Stênio', 'DM', 60, 23], ['Júlio', 'LB', 64, 23], ['Fernando Elizari', 'CM', 61, 35],
       ['Fabinho', 'RW', 80, 27], ['Renato Marques', 'ST', 60, 23], ['Danilo Avelar', 'CB', 65, 37],
       ['Cássio', 'GK', 61, 24], ['Dalberson', 'GK', 60, 29], ['Mariano', 'CB', 68, 40],
       ['Paulinho', 'CB', 67, 22]
     ] },
    {
      n: 'Botafogo', s: 'BOT', c1: '#000000', c2: '#FFFFFF', p: [
       ['Pierrino Faria', 'GK', 76, 37], ['Lúcio Corteijo', 'RB', 76, 33], ['Vieirundinho', 'CB', 78, 33],
       ['Davi Parrela', 'CB', 76, 25], ['Alam Lindeiro', 'LB', 75, 29], ['Edercinho Sepa', 'DM', 74, 25],
       ['Claudiano Sobrino', 'DM', 74, 29], ['Ronaldo Cabrais', 'AM', 83, 29], ['Murilo Sancha', 'RW', 74, 33],
       ['Jadson Vidigal', 'ST', 72, 29], ['Michildo Melo', 'LW', 67, 33], ['Adrian Scitto', 'GK', 74, 29],
       ['Roberto Soira', 'CB', 74, 29], ['Heitorsinho Padilha', 'LB', 74, 29], ['José Mirazar', 'AM', 74, 29],
       ['Kaíqundo Calado', 'RB', 75, 29], ['Paulão Junqueiras', 'ST', 71, 25], ['Juliano Mascarinhas', 'DM', 73, 29]
     ]
    },
    { n: 'Chapecoense', s: 'CHA', c1: '#00A94F', c2: '#FFFFFF', str: 67, p: [
       ['Rafael Santos', 'GK', 63, 37], ['Marcos Vinícius', 'RB', 69, 29], ['Doma', 'CB', 66, 28],
       ['João Paulo', 'CB', 69, 29], ['Mancha', 'LB', 68, 25], ['João Vitor', 'DM', 66, 28],
       ['Robert Santos', 'CM', 67, 23], ['Giovanni Augusto', 'AM', 68, 37], ['Marcinho', 'RW', 66, 31],
       ['Yannick Bolasie', 'ST', 66, 37], ['Neto Pessôa', 'LW', 67, 32], ['Wellington', 'GK', 62, 19],
       ['Rafael Thyere', 'CB', 63, 33], ['Kauan Faria', 'LB', 64, 23], ['Bruno Matias', 'CM', 63, 27],
       ['Maurício Garcez', 'RW', 65, 29], ['João Bom', 'ST', 61, 21], ['Gustavo Talles', 'CB', 62, 23],
       ['Anderson', 'GK', 66, 28], ['Matheus Aurélio', 'GK', 59, 27], ['Victor Caetano', 'DM', 60, 29],
       ['Everton', 'CB', 60, 31]
     ] },
    {
      n: 'Internacional', s: 'INT', c1: '#E30613', c2: '#FFFFFF', p: [
       ['Gabri Prestão', 'GK', 76, 29], ['Adnan Vidual', 'RB', 76, 29], ['Tony Abranjes', 'CB', 77, 33],
       ['Zervandro', 'CB', 75, 25], ['Gerson Armão', 'LB', 75, 25], ['Sidney Pessinho', 'DM', 74, 29],
       ['Elias Fontoira', 'DM', 71, 29], ['Nicolás Formido', 'AM', 70, 25], ['Gustavo Pastinho', 'ST', 64, 29],
       ['Hélton Celanova', 'ST', 69, 29], ['Gusinho Marquenho', 'AM', 69, 25], ['Jairo Farnias', 'GK', 67, 25],
       ['Eltson Marques', 'CB', 68, 29], ['Enzo Merques', 'LB', 70, 29], ['Fabrio Farinha', 'AM', 70, 29],
       ['Diogo Parrela', 'RB', 68, 29], ['Gus Outomouro', 'ST', 68, 29], ['Luan Sendeiro', 'DM', 67, 29]
     ]
    },
    { n: 'Londrina', s: 'LDA', c1: '#0057B8', c2: '#FFFFFF', str: 62, p: [
       ['Arthur', 'GK', 69, 29], ['Daniel Santos', 'RB', 59, 23], ['Breno', 'CB', 61, 22],
       ['Gustavo Salomão', 'CB', 60, 29], ['Thiago Ennes', 'LB', 59, 30], ['Pedro Cacho', 'DM', 64, 27],
       ['Juninho', 'CM', 63, 22], ['Tamarana', 'AM', 61, 22], ['Ruan Lima', 'RW', 60, 21],
       ['Juan Matos', 'ST', 60, 26], ['Pablo', 'LW', 61, 23], ['Elzo', 'GK', 58, 26],
       ['Frazan', 'CB', 55, 30], ['Davi', 'LB', 57, 26], ['Jatobá', 'CM', 56, 31],
       ['Henrique Rafael', 'RW', 56, 33], ['Calyson', 'ST', 60, 33], ['Luís Felipe', 'CB', 60, 25],
       ['Felipe Rissani', 'DM', 53, 22], ['Rayan Ribeiro', 'CB', 55, 30], ['Pedro Jorge', 'CB', 57, 24],
       ['João Maistro', 'CB', 54, 26]
     ] },
    { n: 'Athletic Club-MG', s: 'ATH', c1: '#000000', c2: '#FFE500', str: 63, p: [
       ['Eduardo Freire', 'GK', 61, 28], ['Jhonatan Silva', 'RB', 66, 27], ['Kazim', 'CB', 65, 20],
       ['Lucas Belezi', 'CB', 64, 23], ['Philipe Sampaio', 'LB', 62, 24], ['Alexandre Pena', 'DM', 65, 32],
       ['Fabrício Isidoro', 'CM', 61, 29], ['Gian Cabezas', 'AM', 62, 22], ['Bruninho', 'RW', 65, 22],
       ['Cauã', 'ST', 65, 33], ['Dixon Vera', 'LW', 63, 23], ['Glauco', 'GK', 58, 22],
       ['Sidimar', 'CB', 61, 21], ['Diogo Batista', 'LB', 61, 25], ['Gustavinho', 'CM', 57, 23],
       ['Gabriel Moysés', 'RW', 61, 24], ['Leandro Alves', 'ST', 57, 29], ['Douglas Pelé', 'CB', 59, 25],
       ['Jhonatan Luiz', 'GK', 58, 25], ['Luan Polli', 'GK', 57, 24], ['Enzo Santos', 'DM', 56, 32],
       ['Felipe Vieira', 'CB', 57, 25]
     ] },
    { n: 'Atlético Goianiense', s: 'ACG', c1: '#E30613', c2: '#000000', str: 64, p: [
       ['Léo Rosa', 'GK', 66, 24], ['Junior Barreto', 'RB', 64, 22], ['Natã Felipe', 'CB', 62, 23],
       ['Adriano Martins', 'CB', 64, 23], ['Tito', 'LB', 66, 28], ['Cristiano', 'DM', 61, 25],
       ['Henrique Freitas', 'CM', 64, 24], ['Geovane', 'AM', 65, 32], ['Gustavo Coutinho', 'RW', 64, 32],
       ['Bruno José', 'ST', 63, 27], ['Kahiser Lenis', 'LW', 64, 21], ['Paulo Henrique', 'GK', 60, 33],
       ['Gustavo Daniel', 'CB', 58, 28], ['Ewerthon', 'LB', 62, 28], ['Igor Henrique', 'CM', 61, 32],
       ['Daniel Lima', 'RW', 59, 25], ['Gustavo Maia', 'ST', 58, 27], ['Felipe Guimarães', 'CB', 58, 25],
       ['Paulo Vítor', 'GK', 60, 23], ['Vladimir', 'GK', 59, 33], ['Guilherme Lopes', 'DM', 57, 23],
       ['Warley', 'CB', 59, 31]
     ] },
    { n: 'Avaí', s: 'AVA', c1: '#0057B8', c2: '#FFFFFF', str: 65, p: [
       ['Igor Bohn', 'GK', 66, 30], ['Pedro Costa', 'RB', 66, 33], ['Eduardo Brock', 'CB', 65, 35],
       ['Bruno Baldini', 'CB', 63, 19], ['Mário Sérgio', 'LB', 63, 32], ['Willian Maranhão', 'DM', 66, 31],
       ['João Vitor', 'CM', 64, 28], ['Jamerson', 'AM', 63, 20], ['Hygor', 'RW', 66, 34],
       ['Vágner Love', 'ST', 65, 42], ['Alef Manga', 'LW', 66, 32], ['César Augusto', 'GK', 60, 31],
       ['Wanderson', 'CB', 71, 35], ['Pedrão', 'LB', 59, 22], ['Zé Ricardo', 'CM', 59, 30],
       ['Gaspar', 'RW', 58, 24], ['Thayllon', 'ST', 61, 20], ['Rigley', 'CB', 58, 21],
       ['Otávio', 'GK', 80, 33], ['João Pedro', 'CB', 77, 22], ['Marcos Vinícius', 'CB', 57, 29],
       ['Quaresma', 'DM', 56, 30]
     ] },
    { n: 'Botafogo-SP', s: 'BSP', c1: '#E30613', c2: '#000000', str: 61, p: [
       ['Victor Souza', 'GK', 59, 34], ['Ericson', 'RB', 59, 27], ['Jean Victor', 'CB', 60, 32],
       ['Wallison', 'CB', 63, 25], ['Matheus Costa', 'LB', 59, 31], ['Matheus Barbosa', 'DM', 60, 32],
       ['João Costa', 'CM', 66, 21], ['Gustavo Bochecha', 'AM', 62, 30], ['Robinho', 'RW', 61, 31],
       ['Jonas Toró', 'ST', 62, 27], ['Douglas Baggio', 'LW', 59, 31], ['João Carlos', 'GK', 56, 38],
       ['Orlando Herrera', 'CB', 54, 22], ['Alisson Cassiano', 'LB', 57, 32], ['Edson', 'CM', 59, 35],
       ['Luquinha', 'RW', 54, 26], ['Alexandre Jesus', 'ST', 54, 25], ['Allyson', 'CB', 58, 36],
       ['Brenno', 'GK', 53, 23], ['Gabriel Risso', 'CB', 55, 31], ['Jean Mangabeira', 'CM', 53, 29],
       ['Gabriel Bispo', 'CM', 53, 29]
     ] },
    { n: 'CRB', s: 'CRB', c1: '#E30613', c2: '#FFFFFF', str: 62, p: [
       ['Vitor Caetano', 'GK', 60, 27], ['Matheus Ribeiro', 'RB', 59, 33], ['Luis Segovia', 'CB', 63, 29],
       ['Gegê', 'CB', 62, 32], ['Darlisson', 'LB', 63, 23], ['Lucas Kallyel', 'DM', 62, 22],
       ['Rômulo', 'CM', 70, 30], ['Higor Meritão', 'AM', 59, 32], ['Anselmo Ramon', 'RW', 61, 38],
       ['David', 'ST', 62, 26], ['David Braw', 'LW', 61, 23], ['Matheus Albino', 'GK', 56, 31],
       ['Henri', 'CB', 56, 24], ['Erik', 'LB', 60, 20], ['Baranhas', 'CM', 57, 22],
       ['Thiaguinho', 'RW', 57, 25], ['Rafinha', 'ST', 57, 26], ['Hayner', 'CB', 59, 31],
       ['Fábio', 'GK', 53, 24], ['Mateus Pureza', 'CB', 54, 22], ['Vitinho', 'DM', 53, 25],
       ['Wallace', 'CB', 54, 22]
     ] },
    { n: 'Criciúma', s: 'CRI', c1: '#FFE500', c2: '#000000', str: 64, p: [
       ['Alisson', 'GK', 82, 31], ['Rodrigo', 'RB', 61, 39], ['Luciano Castán', 'CB', 62, 37],
       ['Marcinho', 'CB', 60, 30], ['Jonathan', 'LB', 63, 34], ['Matheus Trindade', 'DM', 60, 30],
       ['Hudson', 'CM', 64, 25], ['Everton Morelli', 'AM', 64, 29], ['Neto Pessoa', 'RW', 63, 32],
       ['Jhonata Robert', 'ST', 63, 27], ['Gabriel Novaes', 'LW', 62, 27], ['Kauã', 'GK', 57, 22],
       ['Marcelo Benevenuto', 'CB', 60, 40], ['Marcelo Hermes', 'LB', 60, 31], ['Juninho', 'CM', 59, 25],
       ['Gabriel Barros', 'RW', 57, 25], ['João Carlos', 'ST', 58, 25], ['Léo Alaba', 'CB', 60, 27],
       ['Caíque', 'GK', 57, 29], ['Heitor Roca', 'CB', 54, 28], ['Ruan Carvalho', 'CB', 55, 20],
       ['Fellipe Mateus', 'CM', 54, 35]
     ] },
    { n: 'Cuiabá', s: 'CUI', c1: '#FFE500', c2: '#00A94F', str: 67, p: [
       ['Arthur', 'GK', 69, 29], ['Matheus Alexandre', 'RB', 66, 27], ['Bruno Alves', 'CB', 70, 35],
       ['Nathan', 'CB', 68, 31], ['Sander', 'LB', 65, 36], ['Lucas Eduardo', 'DM', 68, 22],
       ['Eduardo Vinícius', 'CM', 67, 21], ['Denilson', 'AM', 61, 25], ['Pedrinho', 'RW', 71, 27],
       ['Edu', 'ST', 66, 33], ['Derik Lacerda', 'LW', 68, 27], ['Rhyan', 'GK', 63, 20],
       ['Guilherme Mariano', 'CB', 63, 27], ['Léo Ataíde', 'LB', 63, 22], ['Lucas Mineiro', 'CM', 66, 30],
       ['Yamil Asad', 'RW', 62, 32], ['Juan Christian', 'ST', 65, 25], ['Marcelo Henrique', 'CB', 61, 21],
       ['Mateus Pasinato', 'GK', 62, 34], ['João Silva', 'CB', 63, 20], ['Alan Empereur', 'DM', 60, 32],
       ['Ricardo Cerqueira', 'CB', 62, 24]
     ] },
    { n: 'Náutico', s: 'NAU', c1: '#E30613', c2: '#FFFFFF', str: 61, p: [
       ['Muriel', 'GK', 60, 21], ['Arnaldo', 'RB', 60, 33], ['Betão', 'CB', 61, 25],
       ['Ryan Carlos', 'CB', 59, 23], ['Índio', 'LB', 60, 27], ['Auremir', 'DM', 61, 25],
       ['Wenderson', 'CM', 60, 26], ['Jean Carlos', 'AM', 66, 29], ['Vinícius', 'RW', 60, 20],
       ['Paulo Sérgio', 'ST', 59, 20], ['Victor Andrade', 'LW', 61, 32], ['Gastón Guruceaga', 'GK', 59, 32],
       ['Matheus Ribeiro', 'CB', 56, 21], ['Igor Fernandes', 'LB', 57, 22], ['Léo Oliveira', 'CM', 58, 22],
       ['Kauã Maranhão', 'RW', 57, 20], ['Benjamín Borasi', 'ST', 58, 23], ['Mateus Silva', 'CB', 57, 22],
       ['Felipe Redaelli', 'CM', 55, 23], ['Patricio Núñez', 'CM', 55, 29], ['Luiz Felipe', 'CM', 70, 28],
       ['Júnior Todinho', 'ST', 53, 27]
     ] },
    { n: 'Goiás', s: 'GOI', c1: '#00A94F', c2: '#FFFFFF', str: 68, p: [
       ['Thiago Rodrigues', 'GK', 65, 38], ['Diego Caito', 'RB', 67, 22], ['Luiz Felipe', 'CB', 73, 33],
       ['Anthony', 'CB', 68, 21], ['Lucas Ribeiro', 'LB', 66, 27], ['Gonzalo Freitas', 'DM', 68, 35],
       ['Rafael Gava', 'CM', 69, 33], ['Aloísio Souza', 'AM', 68, 30], ['Esli García', 'RW', 68, 26],
       ['Pedrinho', 'ST', 71, 22], ['Breno Herculano', 'LW', 65, 27], ['Tadeu', 'GK', 63, 34],
       ['Lucas Lovat', 'CB', 64, 29], ['Messias', 'LB', 64, 32], ['Juninho', 'CM', 64, 39],
       ['Edson Carioca', 'RW', 63, 29], ['Vitor Hugo', 'ST', 65, 22], ['Willean Lepo', 'CB', 62, 29],
       ['Rodrigo Andrade', 'CM', 60, 29], ['Baldória', 'CM', 62, 21], ['Régis', 'CM', 61, 34],
       ['Jean Carlos', 'CM', 69, 21]
     ] },
    { n: 'Operário Ferroviário', s: 'OPE', c1: '#000000', c2: '#FFFFFF', str: 62, p: [
       ['Elias', 'GK', 62, 31], ['Diogo Mateus', 'RB', 64, 33], ['Jaime Giraldo', 'CB', 63, 28],
       ['Ryan Santos', 'CB', 61, 22], ['Jhemerson', 'LB', 62, 29], ['Índio', 'DM', 62, 34],
       ['Juan Pablo Zuluaga', 'CM', 60, 33], ['Zé Pagliarini', 'AM', 62, 22], ['Rodrigo Farofa', 'RW', 62, 26],
       ['Vinicius Mingotti', 'ST', 62, 26], ['Rafael Oller', 'LW', 62, 31], ['Lucas Wingert', 'GK', 57, 27],
       ['Gabriel Feliciano', 'CB', 60, 25], ['Joseph', 'LB', 56, 32], ['Jacy', 'CM', 57, 29],
       ['Allano', 'RW', 59, 31], ['Kleiton', 'ST', 59, 27], ['Nilson Júnior', 'CB', 56, 35],
       ['Talles', 'GK', 55, 29], ['Guilherme Lopes', 'GK', 56, 22], ['Thales Oleques', 'DM', 53, 32],
       ['Cristiano', 'CB', 56, 33]
     ] },
    { n: 'Ponte Preta', s: 'PON', c1: '#000000', c2: '#FFFFFF', str: 64, p: [
       ['Pedro Rocha', 'GK', 65, 28], ['Maguinho', 'RB', 64, 34], ['Edson', 'CB', 65, 24],
       ['Saimon', 'CB', 64, 35], ['Sérgio Raphael', 'LB', 65, 34], ['Rodrigo Souza', 'DM', 63, 39],
       ['Dudu', 'CM', 64, 31], ['Gustavo Lopes', 'AM', 66, 21], ['Jean Dias', 'RW', 63, 36],
       ['Jeh', 'ST', 64, 27], ['Renato', 'LW', 65, 36], ['Diogo Silva', 'GK', 61, 40],
       ['Danilo Barcelos', 'CB', 60, 35], ['Artur', 'LB', 68, 32], ['Jhonny Lucas', 'CM', 58, 26],
       ['Éverton Brito', 'RW', 58, 31], ['Bruno Lopes', 'ST', 58, 31], ['Jean Carlos', 'CB', 68, 24],
       ['William', 'GK', 58, 28], ['Emerson Santos', 'DM', 55, 31], ['João Gabriel', 'CB', 59, 21],
       ['Vicente Concha', 'CB', 55, 25]
     ] },
    { n: 'Remo', s: 'REM', c1: '#0057B8', c2: '#FFFFFF', str: 67, p: [
       ['Marcelo Rangel', 'GK', 67, 38], ['Matheus Alexandre', 'RB', 65, 27], ['Thalisson', 'CB', 69, 24],
       ['Léo Andrade', 'CB', 66, 28], ['Marllon', 'LB', 68, 34], ['Giovanni Pavani', 'DM', 68, 30],
       ['Patrick', 'CM', 62, 34], ['Patrick de Paula', 'AM', 70, 27], ['Carlinhos', 'RW', 68, 29],
       ['Jáderson', 'ST', 68, 26], ['Alef Manga', 'LW', 64, 32], ['Ygor Vinhas', 'GK', 62, 32],
       ['Cristian Tassano', 'CB', 60, 30], ['Duplexe Tchamba', 'LB', 70, 28], ['Leonel Picco', 'CM', 68, 28],
       ['Gabriel Taliari', 'RW', 63, 29], ['Yago Pikachu', 'ST', 62, 34], ['Braian Cufré', 'CB', 67, 30],
       ['Ivan', 'GK', 61, 29], ['Kayky Almeida', 'DM', 59, 21], ['Marcelinho', 'CB', 61, 28],
       ['Mayk', 'CB', 62, 27]
     ] },
    { n: 'São Bernardo', s: 'SBE', c1: '#FFE500', c2: '#000000', str: 60, p: [
       ['Alex Alves', 'GK', 59, 21], ['Rodrigo Ferreira', 'RB', 59, 28], ['Hélder', 'CB', 58, 28],
       ['Rafael Forster', 'CB', 61, 24], ['Arthur Henrique', 'LB', 60, 21], ['Kadi', 'DM', 59, 30],
       ['Vitinho', 'CM', 60, 22], ['Romisson', 'AM', 62, 20], ['Lucas Tocantins', 'RW', 63, 27],
       ['Léo Jabá', 'ST', 62, 26], ['Rodolfo', 'LW', 58, 32], ['Júnior Oliveira', 'GK', 57, 32],
       ['Matheus Salustiano', 'CB', 54, 23], ['Hugo Sanches', 'LB', 56, 23], ['Emerson Santos', 'CM', 55, 29],
       ['Fabrício Daniel', 'RW', 58, 29], ['Echaporã', 'ST', 59, 23], ['Léo Duarte', 'CB', 72, 28],
       ['Pedro Carrerete', 'CB', 56, 23], ['Alanzinho', 'CM', 55, 32], ['Lucas Lima', 'CM', 54, 28],
       ['Kauã Jesus', 'CM', 53, 24]
     ] }
  ,
    {
      n: 'Ceará', s: 'CEA', c1: '#000000', c2: '#FFFFFF', p: [
       ['Richard', 'GK', 65, 35], ['Rafael Ramos', 'RB', 68, 31], ['Marllon', 'CB', 68, 34],
       ['Luiz Otávio', 'CB', 68, 38], ['Eric', 'LB', 63, 26], ['Richardson', 'DM', 64, 35],
       ['Lucas Lima', 'CM', 65, 26], ['Fernando Sobral', 'AM', 65, 32], ['Pedro Henrique', 'RW', 71, 36],
       ['Pedro Raul', 'ST', 67, 30], ['Aylon', 'LW', 67, 34], ['Fernando Miguel', 'GK', 61, 41],
       ['Gabriel Lacerda', 'DM', 60, 27], ['Diego', 'LB', 63, 31], ['Matheus Araújo', 'CM', 71, 24],
       ['João Victor', 'RW', 65, 22], ['Alejandro Martínez', 'ST', 61, 29], ['Willian Machado', 'CB', 63, 30],
       ['Keiller', 'GK', 59, 30], ['Bruno Ferreira', 'GK', 58, 32], ['Nicolas', 'CB', 66, 17],
       ['Éder', 'CB', 61, 31]
     ]
    },
    {
      n: 'Sport Recife', s: 'SPT', c1: '#E30613', c2: '#000000', p: [
       ['Thiago Couto', 'GK', 63, 27], ['Allyson', 'RB', 67, 36], ['Lucas Cunha', 'CB', 66, 29],
       ['João Silva', 'CB', 63, 27], ['Renzo', 'LB', 63, 25], ['Fabricio Domínguez', 'DM', 67, 28],
       ['Du Queiroz', 'CM', 63, 26], ['Luciano', 'AM', 66, 23], ['Gonçalo Paciência', 'RW', 66, 32],
       ['Gustavo Maia', 'ST', 63, 25], ['Carlos Alberto', 'LW', 65, 24], ['Caíque França', 'GK', 58, 31],
       ['Rafael Thyere ¹', 'DM', 60, 33], ['Igor Cariús', 'LB', 61, 33], ['Pedro Martins', 'CM', 62, 26],
       ['Chrystian Barletta', 'RW', 60, 25], ['Cristian Ortiz', 'ST', 53, 34], ['Leonel Di Plácido', 'CB', 62, 32],
       ['Davi', 'GK', 58, 21], ['Denis', 'GK', 58, 39], ['Antônio Carlos', 'CB', 69, 33],
       ['Dalbert', 'CB', 60, 33]
     ]
    }
  ]
};
