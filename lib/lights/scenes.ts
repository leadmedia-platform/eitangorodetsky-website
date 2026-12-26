import { stamp, type Dot } from "./core";
import { face } from "./face";
import { arriving, crowd, globe, ripples, site, sky, team, wave } from "./shapes";
import {
  book,
  cards,
  diver,
  door,
  flake,
  flame,
  gum,
  hands,
  loop,
  mic,
  pin,
  screen,
  skyline,
  tree,
  truck,
  two,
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
  writing: () => [stamp(6400, book)],
  innerWorld: () => [wave(7000), stamp(7000, diver), ripples(7000), stamp(7000, tree), stamp(7000, hands)],
} satisfies Record<string, () => Dot[][]>;

export type SceneName = keyof typeof scenes;

export function buildScene(name: SceneName): Dot[][] {
  return scenes[name]();
}
