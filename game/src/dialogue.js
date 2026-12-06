// The Keeper's Lamp — every line the game ever says.
// Dialogue is the story: hints come from the world, never from "try everything".

export const OPENING_LINE = 'Badai datang. Lampunya harus menyala malam ini.';

export const LINES = {
  // The crank (hotspot: engkol).
  crankRusty: 'Engkolnya berkarat. Ia tidak mau berputar tanpa minyak.',
  crankOiled: 'Minyak meresap ke besi. Engkol berderit — lalu berputar! Rumah lampu terangkat.',
  crankDone: 'Engkol sudah berputar. Rumah lampu terbuka lebar.',
  crankNoOil: 'Tangan kosong tidak memutar besi berkarat. Butuh minyak.',
  // The gull (hotspot: camar).
  gullHungry: 'Camar itu memegang batu api di paruhnya. Ia lapar — matanya ke arah rotimu.',
  gullFed: 'Camar itu mematuk rotinya. "Kau memberiku makan. Aku ingat." Ia menjatuhkan batu api.',
  gullDone: 'Camar itu mengangguk. Ia ingat kebaikanmu.',
  gullNoBread: 'Camar itu menatapmu, lalu menatap rotimu. Ia tidak akan melepas batu api begitu saja.',
  // The lamp (hotspot: lampu).
  lampShut: 'Rumah lampu masih tertutup. Engkolnya harus diputar dulu.',
  lampNoFlint: 'Lampu butuh percikan api. Batu api itu masih di paruh camar.',
  lampLit: 'Percikan menyambar sumbu — CAHAYANYA MENYALA! Cahaya emas membelah badai.',
  lampDone: 'Lampu menyala terang. Kapal-kapal di teluk akan pulang dengan selamat.',
  // The logbook (hotspot: logbook).
  logOpen: 'Buku catatan ayah. Tinta lama, halaman yang sering dibuka.',
  // Walking and winning.
  walking: 'Mira berjalan ke sana.',
  won: 'Lampu menyala. Badai boleh datang — teluk tidak lagi gelap.',
};

export const LOG_ENTRIES = {
  crankOiled: 'Engkol sudah diminyaki dan berputar. Rumah lampu terangkat — lampunya bisa dinyalakan.',
  gullFed: 'Camar itu ingat siapa yang memberinya makan. Ia meninggalkan batu api di ambang jendela.',
  lampLit: 'Lampu menyala pukul sembilan malam, sebelum badai mencapai puncaknya. Cahayanya terlihat dari teluk.',
};

/** The logbook's pages: the opening pages plus one line per deed done. */
export function logPages(state) {
  const pages = [
    'Malam ini badai tiba. Lampu besar harus menyala, atau kapal-kapal di teluk buta arah.',
    'Engkol rumah lampu berkarat. Tanpa minyak, ia tidak mau berputar.',
    'Camar di ambang jendela suka mencuri benda berkilau. Ia lapar — roti selalu berhasil.',
  ];
  if (state.flags.crankOiled) pages.push(LOG_ENTRIES.crankOiled);
  if (state.flags.gullFed) pages.push(LOG_ENTRIES.gullFed);
  if (state.flags.lampLit) pages.push(LOG_ENTRIES.lampLit);
  return pages;
}
