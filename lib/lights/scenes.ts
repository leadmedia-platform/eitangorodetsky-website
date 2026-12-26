import { stamp, type Dot } from "./core";
import { face } from "./face";
import { arriving, crowd, globe, ripples, site, sky, team, wave } from "./shapes";
import {
  belt,
  book,
  calendar,
  cards,
  checks,
  diver,
  door,
  flake,
  flame,
  glass,
  gum,
  hands,
  key,
  loop,
  mic,
  note,
  phone,
  pin,
  screen,
  skyline,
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

/** One picture for each essay. Its name goes in the essay's front matter. */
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
  key: () => stamp(6400, key),
  belt: () => stamp(6400, belt),
} satisfies Record<string, () => Dot[]>;

export type SceneName = keyof typeof scenes;
export type PictureName = keyof typeof pictures;

/** A page's scene by its name, or one put together from essay pictures. */
export function buildScene(scene: SceneName | PictureName[]): Dot[][] {
  return typeof scene === "string" ? scenes[scene]() : scene.map((name) => pictures[name]());
}
