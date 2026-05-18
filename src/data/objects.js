/**
 * MVP catalog — IDs and display names are fixed product scope.
 * Magnitudes are representative; positions for deep-sky objects are J2000.
 */
export const OBJECTS = [
  {
    id: 'moon',
    name: 'Moon',
    kind: 'moon',
    representativeMagnitude: -12.6,
  },
  {
    id: 'jupiter',
    name: 'Jupiter',
    kind: 'jupiter',
    representativeMagnitude: -2.2,
  },
  {
    id: 'saturn',
    name: 'Saturn',
    kind: 'saturn',
    representativeMagnitude: 0.7,
  },
  {
    id: 'mars',
    name: 'Mars',
    kind: 'mars',
    representativeMagnitude: -1.5,
  },
  {
    id: 'venus',
    name: 'Venus',
    kind: 'venus',
    representativeMagnitude: -4.0,
  },
  {
    id: 'orion_nebula',
    name: 'Orion Nebula',
    kind: 'dso',
    representativeMagnitude: 4.0,
    raHours: 5.575278,
    decDeg: -5.39,
  },
  {
    id: 'andromeda_galaxy',
    name: 'Andromeda Galaxy',
    kind: 'dso',
    representativeMagnitude: 3.4,
    raHours: 0.712222,
    decDeg: 41.268889,
  },
];
