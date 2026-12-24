# who-can-have-this
Checks what food your pets can eat. Type a food and see whether the dog, cat, chickens or tortoise can have it.

- 130 foods and garden plants, with an answer for each animal and the reason why.
- Copes with spelling mistakes and everyday names: "satsuma", "brocolli", "spag bol".
- Shows who to ring if they've already eaten something dangerous.
- Hide any animals you haven't got.
- Installs to the home screen and works with no signal.
- Updates itself: it looks for a new version whenever it's opened and switches to it. If you're already in the middle of something, it asks first. The version date is at the bottom of the page.

## Where the answers come from

- **Every yes links to its source**: vets, animal charities, and a few pet and smallholding sites. The tests fail if a yes doesn't have one.
- Where sources disagreed, it gives the more cautious answer.
- A no without a link is a precaution.
- "Not checked" means nothing was found. It's never a yes in disguise.
- The sources were read in December 2026. They can change, so check them now and then.

**Chickens:** in the UK it's against the law to feed hens anything that's been in your kitchen, even as pets. So most fruit and veg says "Not from the kitchen": it's safe, but only straight from the garden or shop.

**Tortoise:** answers are for Hermann's and other Mediterranean tortoises.

This isn't a vet. If an animal is ill, young or on medication, ask yours first.

## Running it

It's one page of plain HTML, CSS and JavaScript with no build step.

```
python3 -m http.server 8000
```

Then open http://localhost:8000. Run the tests with `npm test`.

To host it on GitHub Pages: **Settings > Pages > Deploy from a branch > main, / (root)**.

## Adding or changing a food

Everything is in `index.html`, in the script marked `data`. Each food is one line:

```
["Banana","bananas","Fruit",y("","dt"),null,k("","ra"),FRUIT],
```

That's the name, other words for it, the group, then dog, cat, hens and tortoise. `y` is yes, `s` is a little, `k` is fine for hens but not from the kitchen, `n` is no, `x` is dangerous and `null` is not checked. In the brackets go the reason, then which `SOURCES` it came from.

The Rubik font is used under the SIL Open Font License (`fonts/OFL.txt`).
