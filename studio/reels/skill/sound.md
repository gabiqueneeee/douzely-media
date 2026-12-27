# Sound (`sfx.py`, `mix.py`, `soundcheck.py`)
Everything is ours. `python3 sfx.py` writes all of them to /tmp/sfx and measures them. In a scene: `[second, name, {"gain": 1, "pitch": 1, "dur": 1}]` from `sounds(F)`, or in the script: `"sfx": [["beat", 0.2, "boom", {}]]`.

- **Hits**: boom (a face, a word), nuke (the end of the world), sonic (faster than sound), slap, punch, pipe (something hard and stupid falls), glass, wallbreak, shock, zap, thunder
- **Climbs**: riser (put the next thing exactly on its end), choir, doom, drums, heart, cowbells, rumble, space, alarm
- **Bodies and creatures**: chew, gulp, squeak, honk, fart, slide, slidedown, cloth, bird, cricket, ringing, microwave
- **Apps gone wrong**: pingstorm, wrongbuzz, cash, glitch, rewind, drop, levelup
- **Camera**: zoom, swish
- **Recorded for us**: choirbig, powerup, jet, cityquake, gasp, dino, munch, sip, snore, pages, printer, locks
- **The last sound of each business**: logo_fivedaysite, logo_mendmyapp, logo_bestbits, logo_secondorder, logo_lightershop, logo_biendit, logo_choirbird

## Rules
1. A hit on the first picture. Then something new to hear at least every 2.5 s.
2. A boom is never alone: crack on top, body at 100 to 300 Hz. `"loop": true` in the script does this for the whole mix, sets it to -14 LUFS and keeps it under -1 dB.
3. The louder the climb, the emptier the stop. `"hush": [["stop", 0, .28]]` is real silence.
4. After the silence, the smallest sound there is: a click, a chew, a microwave.
5. The voice is at least 3 dB over the rest while it tells the joke (`make.py` prints it). A scream may drown.
6. The end has a riser of 0.7 s that stops where the first boom starts.
7. It works without sound. Every spoken word is written.

## The shout
`bomba` is our own recording ("Bombaclat!", one word, a library voice, torn and with a boom under it), 1 s and a tail. The owner wants it in about 10 percent of the reels, and he had the second word, "wallahi", taken out on 27 December: never put it back. Use it on the biggest disaster of the reel, on a face with its mouth open, straight into a silence. In sloth-lunch the Earth shouts it: `"sfx": [["earth", 0.12, "bomba", {"to": 1.2, "gain": 2.1, "out": 0.02}]]`. Never as a joke about a people or an accent. It is a strong swear word in Jamaica, so some customers will not laugh: never in a paid advert, and always keep the version without it next to it. The checker refuses it when one of the last nine reels had it.

## Never
A sound, song or voice that belongs to someone else, however old the meme: no original "vine boom", no metal pipe file, no phonk song, no trending song on a business account. In December 2026 Universal Music sued a coffee brand for exactly that.
