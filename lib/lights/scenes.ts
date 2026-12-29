import { stamp, type Dot } from "./core";
import { face } from "./face";
import { arriving, crowd, globe, ripples, site, sky, team, wave } from "./shapes";
import {
  belt,
  book,
  calendar,
  cards,
  checks,
  coins,
  diver,
  door,
  drop,
  flake,
  flame,
  glass,
  gum,
  hands,
  hotel,
  house,
  key,
  loop,
  mic,
  night,
  note,
  phone,
  pin,
  plug,
  screen,
  skyline,
  tags,
  talk,
  tree,
  truck,
  two,
  websites,
} from "./drawings";

/** The pictures for each page, one per step, in the order the steps appear. */
const scenes = {
  home: () => {
    const first = face();
    const n = first.length;
    return [first, ripples(n), site(n), sky(n)];
  },
  work: () => [
    site(6400),
    stamp(6400, door),
    stamp(6400, truck),
    stamp(6400, flame),
    stamp(6400, flake),
    stamp(6400, gum),
    stamp(6400, mic),
    stamp(6400, skyline),
  ],
  services: () => [crowd(6400), site(6400), arriving(6400)],
  ai: () => {
    const first = face();
    return [first, stamp(first.length, loop), stamp(first.length, screen)];
  },
  pitBoss: () => [stamp(6400, cards)],
  about: () => [globe(8200), stamp(8200, pin), team(8200), stamp(8200, two)],
  innerWorld: () => [wave(7000), stamp(7000, diver), ripples(7000), stamp(7000, tree), stamp(7000, hands)],
} satisfies Record<string, () => Dot[][]>;

/** Single pictures, used by name: in an essay's front matter, a case study, or the 90 days. */
const pictures = {
  book: () => stamp(6400, book),
  note: () => stamp(6400, note),
  sky: () => sky(6400),
  glass: () => stamp(6400, glass),
  websites: () => stamp(6400, websites),
  checks: () => stamp(6400, checks),
  calendar: () => stamp(6400, calendar),
  phone: () => stamp(6400, phone),
  talk: () => stamp(6400, talk),
  pin: () => stamp(6400, pin),
  key: () => stamp(6400, key),
  belt: () => stamp(6400, belt),
  crowd: () => crowd(6400),
  site: () => site(6400),
  arriving: () => arriving(6400),
  loop: () => stamp(6400, loop),
  door: () => stamp(6400, door),
  truck: () => stamp(6400, truck),
  flame: () => stamp(6400, flame),
  flake: () => stamp(6400, flake),
  gum: () => stamp(6400, gum),
  mic: () => stamp(6400, mic),
  skyline: () => stamp(6400, skyline),
  house: () => stamp(6400, house),
  drop: () => stamp(6400, drop),
  coins: () => stamp(6400, coins),
  tags: () => stamp(6400, tags),
  night: () => stamp(6400, night),
  hotel: () => stamp(6400, hotel),
  plug: () => stamp(6400, plug),
} satisfies Record<string, () => Dot[]>;

export type SceneName = keyof typeof scenes;
export type PictureName = keyof typeof pictures;

/** A page's scene by its name, or one put together from single pictures. */
export function buildScene(scene: SceneName | PictureName[]): Dot[][] {
  return typeof scene === "string" ? scenes[scene]() : scene.map((name) => pictures[name]());
}
