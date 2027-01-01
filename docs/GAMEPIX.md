# Jianbing Legend · GamePix test build

The Pages and offline editions contain no ad SDK. Build the separate test archive with Node, npm and Python 3.

```sh
npm ci
npm test
npm run build:gamepix
python3 -m zipfile -t output/jianbing-gamepix.zip
```

The archive root contains `index.html`, a fingerprinted script, the matching startup atlas and the optional plate image. Upload the archive only after reviewing it in the official testing environment. Never upload the repository, play.html or the entire output folder. Do not add tracking scripts or a second ad SDK.

## Suggested listing

**Jianbing Legend** · Cooking / Time management · English and Simplified Chinese · Touch or mouse

Run a street stall and make each crispy Chinese pancake by hand. Circle the griddle, crack the eggs, brush on sauce and fold around a crunchy filling. Read each order carefully. One regular wants a second egg, another wants no cilantro. Spend your tips on faster tools and juggle up to three hot griddles.

**Controls**
Tap the jug and drag a circle. Pick up an egg, press the pancake and pull sideways to open the shell. Sweep from the yolk to spread it. Tap the spatula, add toppings and brush on sauce. Drag the lower edge up, tap the bag and select the customer. Tap the stall owner to refill ingredients.

## Integration and checks

- Only this archive includes GamePix SDK v3. Progress accounts for both downloads and image decoding. The title waits for the SDK acknowledgment when present. The first shift or practice session sends the start event once.
- Host pause and ad playback block input, stop cooking time and mute audio. Returning leaves an existing player pause in place. The personal sound setting is retained.
- A possible interstitial follows a player's choice to start another day from a naturally completed, earning shift. Viewing the receipt, practicing, early closing and cooking do not trigger it. No rewarded ads or real-money sales are included.
- The CI browser check intercepts the SDK with a test double in a 640 × 480 iframe. Test the real callbacks, successful and unavailable ads, audio recovery and mobile embedding in the official Testing Toolkit before submission. No production ad impressions are requested by CI.
- Prepare a representative icon and a titled cover matching the English game name. Verify dimensions, rights and any distribution terms in the portal. A separate device playtest, portal review and approval are outstanding.

## References

- [Submission guidelines](https://partners.gamepix.com/guidelines/submission)
- [JavaScript SDK](https://partners.gamepix.com/sdk/doc/javascript)
- [Developer portal](https://partners.gamepix.com/)
