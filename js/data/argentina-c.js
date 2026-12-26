/* =========================================================================
   PRIMERA C METROPOLITANA — cuarta división del ascenso de AMBA
   Veintisiete equipos a una sola vuelta. Los tres primeros suben a la
   Primera B Metropolitana y de allí bajan otros tres. Juegan la Copa
   Argentina como el resto de las categorías.
   Las plantillas las genera el simulador a partir del nivel de cada club.
   ========================================================================= */
window.LEAGUES = window.LEAGUES || {};
window.LEAGUES.argentina4 = {
  id: 'argentina4', name: 'Primera C Metropolitana', country: 'Argentina', tier: 4,
  ucl: 0, rel: 0, single: true, sinCopa: true, pool: 'latam', squadSize: 17, teams: [
    { n: 'Atlas', s: 'ATL', c1: '#D52B1E', c2: '#FFFFFF', str: 52, p: [] },
    { n: 'Berazategui', s: 'BER', c1: '#0B4EA2', c2: '#FFD100', str: 52, p: [] },
    { n: 'Cañuelas', s: 'CAN', c1: '#1B7A3D', c2: '#FFFFFF', str: 53, p: [] },
    { n: 'Central Ballester', s: 'CBA', c1: '#111111', c2: '#FFFFFF', str: 52, p: [] },
    { n: 'Central Córdoba (R)', s: 'CCR', c1: '#8B1A1A', c2: '#FFFFFF', str: 51, p: [] },
    { n: 'Centro Español', s: 'CES', c1: '#C8102E', c2: '#FFD100', str: 52, p: [] },
    { n: 'Claypole', s: 'CLA', c1: '#0057B8', c2: '#FFFFFF', str: 52, p: [] },
    { n: 'Defensores de Cambaceres', s: 'CAM', c1: '#00843D', c2: '#FFFFFF', str: 51, p: [] },
    { n: 'Deportivo Español', s: 'DES', c1: '#E30613', c2: '#FFD100', str: 52, p: [] },
    { n: 'Deportivo Paraguayo', s: 'DPA', c1: '#D52B1E', c2: '#FFFFFF', str: 51, p: [] },
    { n: 'El Porvenir', s: 'POR', c1: '#0B4EA2', c2: '#FFD100', str: 51, p: [] },
    { n: 'Estrella del Sur', s: 'EDS', c1: '#1B7A3D', c2: '#FFFFFF', str: 52, p: [] },
    { n: 'J. J. Urquiza', s: 'JJU', c1: '#111111', c2: '#FFFFFF', str: 51, p: [] },
    { n: 'Juventud Unida', s: 'JUV', c1: '#8B1A1A', c2: '#FFFFFF', str: 51, p: [] },
    { n: 'General Lamadrid', s: 'LAM', c1: '#C8102E', c2: '#FFD100', str: 50, p: [] },
    { n: 'Leandro N. Alem', s: 'ALE', c1: '#0057B8', c2: '#FFFFFF', str: 51, p: [] },
    { n: 'Leones de Rosario', s: 'LEO', c1: '#00843D', c2: '#FFFFFF', str: 51, p: [] },
    { n: 'Lugano', s: 'LUG', c1: '#E30613', c2: '#FFD100', str: 49, p: [] },
    { n: 'Luján', s: 'LUJ', c1: '#D52B1E', c2: '#FFFFFF', str: 50, p: [] },
    { n: 'Mercedes', s: 'MER', c1: '#0B4EA2', c2: '#FFD100', str: 51, p: [] },
    { n: 'Muñiz', s: 'MUN', c1: '#1B7A3D', c2: '#FFFFFF', str: 50, p: [] },
    { n: 'Puerto Nuevo', s: 'PNU', c1: '#111111', c2: '#FFFFFF', str: 50, p: [] },
    { n: 'Sacachispas (C)', s: 'SAC', c1: '#8B1A1A', c2: '#FFFFFF', str: 50, p: [] },
    { n: 'Sportivo Barracas', s: 'SBA', c1: '#C8102E', c2: '#FFD100', str: 48, p: [] },
    { n: 'UAI Urquiza', s: 'UAI', c1: '#E30613', c2: '#FFFFFF', str: 54, p: [
       ['Leonel Becerra', 'GK', 55, 21], ['Matías Alaniz', 'RB', 56, 27], ['Agustín Cáceres', 'CB', 55, 19],
       ['Joaquín Ferrara', 'CB', 53, 21], ['Quimey Gaitán', 'LB', 54, 24], ['Mauricio Aguirre', 'DM', 55, 26],
       ['Luciano Arcuri', 'CM', 53, 28], ['Lionel Forni', 'AM', 53, 20], ['Maximiliano Brito', 'RW', 53, 35],
       ['Pablo Cáceres', 'ST', 56, 24], ['José Ingratti', 'LW', 56, 26], ['Augusto Bottini', 'GK', 51, 28],
       ['Nahuel Menéndez', 'CB', 52, 32], ['Fransico Natale Oertly', 'LB', 50, 22], ['Elías Galli', 'CM', 50, 23],
       ['Walter Naranjo', 'RW', 52, 25], ['Ramiro Scarcella', 'ST', 50, 24], ['Cristian Ordoñez', 'CB', 51, 31],
       ['Eros Vera', 'GK', 46, 20], ['Ignacio Viain', 'GK', 49, 27], ['Santino Piccinetti', 'DM', 47, 22],
       ['Federico Postel', 'CB', 48, 23]
     ] },
    { n: 'Victoriano Arenas', s: 'VIC', c1: '#0057B8', c2: '#FFFFFF', str: 49, p: [] },
    { n: 'Yupanqui', s: 'YUP', c1: '#00843D', c2: '#FFFFFF', str: 49, p: [] },
    { n: 'Argentino de Rosario', s: 'ARO', c1: '#E30613', c2: '#FFD100', str: 49, p: [] },
  ]
};
