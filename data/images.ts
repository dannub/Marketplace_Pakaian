/**
 * Registry foto Unsplash yang dipakai di seluruh situs.
 * Semua ID sudah dicek manual (dibuka dan dilihat) supaya kontennya memang
 * fashion editorial / streetwear / flatlay produk, bukan foto acak.
 * Ganti nilai id di sini saja apabila ingin memakai sumber foto produksi sendiri.
 */
function unsplash(id: string, width = 1400, quality = 80) {
  return `https://images.unsplash.com/photo-${id}?w=${width}&q=${quality}&auto=format&fit=crop`;
}

const id = {
  // --- Hero & campaign (editorial, besar) ---
  heroWanita: "1509631179647-0177331693ae",
  heroPria: "1509942774463-acf339cf87d5",
  campaignWanita: "1595777457583-95e059d581b8",
  campaignPria: "1520975954732-35dd22299614",
  saleShopper: "1483985988355-763728e1935b",
  lookbookRack: "1490481651871-ab68de25d43d",

  // --- Category poster ---
  categoryWanitaPortrait: "1524504388940-b1c1722653e1",
  categoryPriaLandscape: "1516257984-b1b4d707412e",
  categoryAksesoriSmall: "1584917865442-de89df76afd3",

  // --- Wanita look ---
  wanitaLook1: "1487412720507-e7ab37603c6f",
  wanitaLook2: "1515372039744-b8f02a3ae446",
  wanitaLook3: "1554568218-0f1715e72254",
  wanitaLook4: "1529139574466-a303027c1d8b",
  wanitaLook5: "1475180098004-ca77a66827be",
  wanitaLook6: "1595777457583-95e059d581b8",
  wanitaLook7: "1596783074918-c84cb06531ca",
  wanitaShopper: "1483985988355-763728e1935b",
  wanitaSheer: "1524504388940-b1c1722653e1",

  // --- Pria look ---
  priaLook1: "1544022613-e87ca75a784a",
  priaLook2: "1571945153237-4929e783af4a",
  priaLook3: "1487222477894-8943e31ef7b2",
  priaLook4: "1516257984-b1b4d707412e",
  priaLook5: "1520975954732-35dd22299614",
  priaLook6: "1509942774463-acf339cf87d5",
  priaLook7: "1591047139829-d91aecb6caea",
  priaGraphicTee: "1503341504253-dff4815485f1",
  priaCap: "1622445275576-721325763afe",
  priaGroupLifestyle: "1490578474895-699cd4e2cf59",

  // --- Aksesori ---
  aksesoriShoesFlatlay: "1490114538077-0a7f8cb49891",
  aksesoriSneakerWhite: "1600185365483-26d7a4cc7519",
  aksesoriSneakerColor: "1560769629-975ec94e6a86",
  aksesoriHeelsFloral: "1543163521-1bf539c55dd2",
  aksesoriHandbagRed: "1584917865442-de89df76afd3",
  aksesoriShirtsFolded: "1602810318383-e386cc2a3ccf",
  aksesoriFlatlayJeansShoes: "1516763296043-f676c1105999",
  aksesoriFlatlayBoots: "1516762689617-e1cffcef479d",
  aksesoriFlatlayMinimal: "1544441893-675973e31985",

  // --- Detail / texture / gallery secondary ---
  detailRackWhite: "1490481651871-ab68de25d43d",
  detailRackWarm: "1445205170230-053b83016050",
  detailRackColorful: "1567401893414-76b7b1e5a7a5",
  detailTeesColorful: "1542060748-10c28b62716f",
  detailTeesGreen: "1523381210434-271e8be1f52b",
  detailDenimWall: "1560243563-062bfc001d68",
  detailStoreInterior: "1441986300917-64674bd600d8",

  // --- Portrait avatar (review / account) ---
  portraitWoman1: "1502685104226-ee32379fefbe",
  portraitWoman2: "1524250502761-1ac6f2e30d43",
  portraitMan1: "1506794778202-cad84cf45f1d",
  portraitWoman3: "1531123897727-8f129e1688ce",
  portraitWoman4: "1544005313-94ddf0286df2",
  portraitWoman5: "1489424731084-a5d8b219a5bb",
  portraitMan2: "1500648767791-00dcc994a43e",
  portraitWoman6: "1573496359142-b8d87734a5a2",
} as const;

export type PhotoKey = keyof typeof id;

export function photo(key: PhotoKey, width = 1400, quality = 80) {
  return unsplash(id[key], width, quality);
}
