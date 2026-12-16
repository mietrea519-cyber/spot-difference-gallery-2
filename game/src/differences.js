// differences.js — the club album: six postcard pairs and every lie
// hidden in each twin. Coordinates live in 560x420 postcard space;
// `r` is how generous a click may be, `label` is read aloud on a find.


const SCENES = [
  {
    id: 'harbor', name: 'Harbor Dawn', place: 'Saltwick Bay',
    difficulty: 'Gentle', parSeconds: 90, paint: paintHarborDawn,
    differences: [
      { id: 'sun', x: 468, y: 72, r: 40, label: 'the sun blushed pink' },
      { id: 'stripe', x: 104, y: 211, r: 30, label: 'a lighthouse stripe turned teal' },
      { id: 'rowboat', x: 454, y: 296, r: 46, label: 'the little rowing boat sailed off' },
      { id: 'flag', x: 352, y: 204, r: 28, label: 'the red flag is gone' },
      { id: 'barrel', x: 87, y: 362, r: 34, label: 'a dock barrel vanished' },
      { id: 'gull', x: 352, y: 88, r: 30, label: 'one gull flew away' },
    ],
  },
  {
    id: 'market', name: 'Lantern Market', place: 'Old Town, dusk',
    difficulty: 'Gentle', parSeconds: 100, paint: paintLanternMarket,
    differences: [
      { id: 'sign', x: 280, y: 150, r: 54, label: 'the tea house became a pie house' },
      { id: 'cat', x: 474, y: 326, r: 36, label: 'the crate cat slipped away' },
      { id: 'lantern', x: 124, y: 117, r: 30, label: 'a lantern changed colour' },
      { id: 'fruit', x: 77, y: 294, r: 38, label: 'oranges turned into apples' },
      { id: 'awning', x: 439, y: 213, r: 50, label: 'the cake stall awning went purple' },
      { id: 'plant', x: 52, y: 256, r: 34, label: 'the hanging plant is missing' },
    ],
  },
  {
    id: 'camp', name: 'Pine Camp', place: 'Lake Miren shore',
    difficulty: 'Steady', parSeconds: 120, paint: paintPineCamp,
    differences: [
      { id: 'moon', x: 484, y: 62, r: 38, label: 'the crescent moon filled in' },
      { id: 'snow', x: 128, y: 126, r: 38, label: 'the snow cap melted' },
      { id: 'owl', x: 500, y: 132, r: 36, label: 'the owl left its branch' },
      { id: 'tentlight', x: 238, y: 272, r: 30, label: 'the tent lamp went out' },
      { id: 'sign', x: 84, y: 297, r: 44, label: 'the signpost changed its mind' },
      { id: 'pack', x: 167, y: 352, r: 38, label: 'the backpack changed colour' },
      { id: 'mug', x: 374, y: 371, r: 28, label: 'the cocoa mug is gone' },
    ],
  },
  {
    id: 'workshop', name: "The Clockmaker's Workshop", place: 'No. 9 Cog Lane',
    difficulty: 'Steady', parSeconds: 130, paint: paintClockmakersWorkshop,
    differences: [
      { id: 'poster', x: 116, y: 130, r: 56, label: 'the poster changed its motto' },
      { id: 'clock', x: 288, y: 122, r: 60, label: 'the clock tells another time' },
      { id: 'gear', x: 414, y: 96, r: 44, label: 'a brass gear turned teal' },
      { id: 'flower', x: 521, y: 214, r: 34, label: 'the shelf flower vanished' },
      { id: 'lamp', x: 158, y: 256, r: 40, label: 'the desk lamp went dark' },
      { id: 'wrench', x: 352, y: 318, r: 38, label: 'the wrench is missing' },
      { id: 'cat', x: 472, y: 372, r: 46, label: 'the workshop cat woke and left' },
    ],
  },
  {
    id: 'street', name: 'Rainy Night Street', place: 'Umbrella Row',
    difficulty: 'Sharp-eyed', parSeconds: 150, paint: paintRainyNightStreet,
    differences: [
      { id: 'moon', x: 502, y: 50, r: 36, label: 'the moon hid behind cloud' },
      { id: 'window', x: 111, y: 149, r: 40, label: 'a lit window went dark' },
      { id: 'neon', x: 366, y: 166, r: 56, label: 'the neon sign changed its trade' },
      { id: 'cat', x: 512, y: 196, r: 34, label: 'the window cat moved out' },
      { id: 'awning', x: 108, y: 255, r: 52, label: 'the bakery awning turned teal' },
      { id: 'lamp', x: 288, y: 192, r: 36, label: 'the streetlamp glows green' },
      { id: 'umbrella', x: 323, y: 254, r: 60, label: 'the umbrella changed colour' },
      { id: 'cone', x: 150, y: 370, r: 38, label: 'the traffic cone is gone' },
    ],
  },
  {
    id: 'garden', name: 'Rooftop Garden', place: 'Above Fern Street',
    difficulty: 'Sharp-eyed', parSeconds: 160, paint: paintRooftopGarden,
    differences: [
      { id: 'bunting', x: 284, y: 104, r: 34, label: 'a bunting flag changed colour' },
      { id: 'sunflower', x: 100, y: 196, r: 40, label: 'a sunflower lost its head' },
      { id: 'bee', x: 336, y: 158, r: 40, label: 'the bee buzzed off' },
      { id: 'butterfly', x: 412, y: 192, r: 44, label: 'the butterfly changed colour' },
      { id: 'birdhouse', x: 508, y: 205, r: 44, label: 'the birdhouse is missing' },
      { id: 'tomatoes', x: 262, y: 290, r: 52, label: 'the tomatoes were picked' },
      { id: 'sign', x: 193, y: 333, r: 46, label: 'the garden sign was repainted' },
      { id: 'can', x: 506, y: 378, r: 48, label: 'the watering can changed colour' },
    ],
  },
];

// The twin's flag set: every difference switched on at once.
function twinFlags(scene) {
  const flags = {};
  for (const diff of scene.differences) flags[diff.id] = true;
  return flags;
}

// Which unfound difference (if any) a click at postcard coords hits.
function differenceAt(scene, foundIds, x, y) {
  let best = null, bestDist = Infinity;
  for (const diff of scene.differences) {
    if (foundIds.has(diff.id)) continue;
    const dist = Math.hypot(diff.x - x, diff.y - y);
    if (dist <= diff.r && dist < bestDist) { best = diff; bestDist = dist; }
  }
  return best;
}
