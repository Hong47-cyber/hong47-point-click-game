// The Keeper's Lamp — screenshot staging: each shot plays the real rules
// forward from a fresh world, the way a player would, then freezes the clock.
// The frame is what a short game really looks like, and the same shot always
// gives the same frame. (Pattern: the kit starter's shots.js.)

/**
 * Stage a screenshot scene. `game` is { state, teleport(x), act(id) }:
 * teleport moves Mira at once, act runs the same puzzle action a click runs.
 */
export function stageShot(name, game) {
  const { state } = game;
  if (name === '2') {
    state.selected = 'oil';
    game.teleport(990);
    game.act('crank');
    state.frozenTime = 2600;
    return;
  }
  if (name === '3') {
    state.selected = 'oil';
    game.act('crank');
    state.selected = 'bread';
    game.teleport(430);
    game.act('gull');
    state.hover = 'lamp';
    state.frozenTime = 3600;
    return;
  }
  if (name === '4') {
    state.selected = 'oil';
    game.act('crank');
    state.selected = 'bread';
    game.act('gull');
    state.selected = 'flint';
    game.teleport(700);
    game.act('lamp');
    state.frozenTime = 5200;
    return;
  }
  // Shot 1 (or anything else): the opening frame.
  state.hover = 'crank';
  state.frozenTime = 1400;
}
