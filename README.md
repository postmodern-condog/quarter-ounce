# Quarter ounce

A small game for getting better at making up cocktails, not just following recipes.

![Four equal layers of mezcal, Aperol, lime and yellow Chartreuse filling the screen, with a shelf of bottles beside them](docs/screenshot.png)

The screen is the glass. Tap a bottle and the drink rises in layers, and each ingredient's name stretches to the size of its pour. Two ounces of rum is huge. A quarter ounce of syrup is a sliver.

## How to play

A night is six drinks:

1. **Fix two.** The ingredients are right and the amounts are wrong.
2. **Finish two.** Part of the drink is in the glass. You can add more of it but not take it out. Choose what goes with it, and how much.
3. **Make two.** You get an order and an empty glass.

Two of the six are sours. The other four are a mix of old fashioneds, Manhattans or martinis, and Negronis, with at least one of each.

Tap a bottle to pour ¼ oz. Tap a layer to take some out. Then taste: the guest drinks as much as the drink deserves, and you see why, which flavors get along, and how yours compares with the closest classic.

The game opens on a home screen with three ways in. Tap **Quarter ounce** at the top, or use your browser's back button, to return there from anywhere, and your drinks wait for you.

- **Play** starts a night. Once you are under way it becomes **Keep going**, and you can restart the night or deal a new one.
- **Open bar** puts out all 39 ingredients so you can try an idea before spending real liquor on it. If a drink lands in both pale blocks and isn't close to a cocktail the game knows, you can name it and save it. **Saved** lists your drinks and copies them all at once. They last until you close the tab.
- **Basics** is a quick reference: how to tell what kind of drink you are making, the starting ratio for each kind, and a few facts worth remembering. You can also open it while you are making a drink.

## Run it

There is nothing to install or build. Open `game/index.html` in a browser.

## How the scoring works

- **Balance** comes from approximate sugar, acid, alcohol and bitterness figures for each ingredient, after ice has diluted the drink. The dilution curves are from Dave Arnold's *Liquid Intelligence*.
- **Pairing** comes from about 300 hand-written notes on how two ingredients get along. These are opinions. If your tongue disagrees, change them in `game/model.js`.

It covers short drinks only, so no soda, egg white or cream.

## Change it

| File | What is in it |
| --- | --- |
| `game/model.js` | Ingredients, pairings, classics, orders, the basics page and scoring |
| `game/index.html` | The page, the pouring and the tasting |
| `game/test.js` | Checks for the scoring |

After changing the model, check that the classics still score well:

```bash
cd game
node test.js
```

To see how many good answers an order has, pass its id from `model.js`:

```bash
node test.js c12
```
