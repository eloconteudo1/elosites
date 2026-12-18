/** Campos ainda não preenchidos ficam como "PREENCHER" nos JSONs; o tema não renderiza esses links. */
export const preenchido = (v?: string) => !!v && !v.startsWith("PREENCHER");
export const mapsLink = (endereco: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(endereco)}`;
