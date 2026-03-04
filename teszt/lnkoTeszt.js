import { lnko } from "../fuggvenyek.js";

function lnkoTeszt() {
  //a többszöröse b-nek
  let a = 18;
  let b = 3;
  let eredmeny = lnko(a, b);
  console.assert(
    eredmeny === 3,
    `a= ${a},b= ${b},elvárt:3, kapott ${eredmeny}`,
    "Az a többszöröse b-nek",
  );
  //a nem többszöröse b-nek, de az lnko>1 24,18
  a = 24;
  b = 18;
  eredmeny = lnko(a, b);
  console.assert(
    eredmeny === 6,
    `a= ${a},b= ${b},elvárt:6, kapott ${eredmeny}`,
    "Az a nem többszöröse b-nek, de az lnko>1",
  );
  //lnko=1, de egyik szám sem prím, relatív prímek
  a = 6;
  b = 35;
  eredmeny = lnko(a, b);
  console.assert(
    eredmeny === 1,
    `a= ${a},b= ${b},elvárt:1, kapott ${eredmeny}`,
    "A két szám relatív prím, nincs 1-nél nagyobb közös osztójuk.",
  );
  //két prímszám
  a = 11;
  b = 7;
  eredmeny = lnko(a, b);
  console.assert(
    eredmeny === 1,
    `a= ${a},b= ${b},elvárt:1, kapott ${eredmeny}`,
    "Két különböző prímszám, ezért az lnko értéke 1.",
  );
  //két azonos szám
  a = 16;
  b = 16;
  eredmeny = lnko(a, b);
  console.assert(
    eredmeny === 16,
    `a= ${a},b= ${b},elvárt:16, kapott ${eredmeny}`,
    "A két szám megegyezik, ezért az lnko maga a szám.",
  );
  //két negatív szám
  a = -24;
  b = -18;
  eredmeny = lnko(a, b);
  console.assert(
    eredmeny === 6,
    `a= ${a},b= ${b},elvárt:6, kapott ${eredmeny}`,
    "Az abszolút értékek miatt az lnko pozitív.",
  );
  //egyik pozitív, másik negatív
  a = 24;
  b = -18;
  eredmeny = lnko(a, b);
  console.assert(
    eredmeny === 6,
    `a= ${a},b= ${b},elvárt:6, kapott ${eredmeny}`,
    "Eltérő előjelű számok esetén az lnko-t az abszolút értékek szerint számoljuk.",
  );
}

lnkoTeszt2();

function lnkoTeszt2() {
  const tesztEsetLista = [
    {
      a: 18,
      b: 3,
      vart: 3,
      szoveg: "Az a többszöröse b-nek",
    },
    {
      a: 24,
      b: 18,
      vart: 6,
      szoveg: "Az a nem többszöröse b-nek, de az lnko>1",
    },
    {
      a: 6,
      b: 35,
      vart: 1,
      szoveg: "A két szám relatív prím, nincs 1-nél nagyobb közös osztójuk.",
    },
    {
      a: 11,
      b: 7,
      vart: 1,
      szoveg: "Két különböző prímszám, ezért az lnko értéke 1.",
    },
    {
      a: 16,
      b: 16,
      vart: 16,
      szoveg: "A két szám megegyezik, ezért az lnko maga a szám.",
    },
    {
      a: -24,
      b: -18,
      vart: 6,
      szoveg: "Az abszolút értékek miatt az lnko pozitív.",
    },
    {
      a: 24,
      b: -18,
      vart: 6,
      szoveg:
        "Eltérő előjelű számok esetén az lnko-t az abszolút értékek szerint számoljuk.",
    },
  ];
  for (let index = 0; index < tesztEsetLista.length; length++) {
    let eredmeny = lnko(tesztEsetLista[0].a, tesztEsetLista[0].b);
    console.assert(
      eredmeny === tesztEsetLista[0].vart,
      `a= ${tesztEsetLista[0].a},b= ${tesztEsetLista[0].b},elvárt:${tesztEsetLista[index].vart}, kapott ${eredmeny}`,
      tesztEsetLista[index].szoveg,
    );
  }

  console.log("Minden teszt lefutott");
}
