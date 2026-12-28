# Hitman: Absolution

The King of Chinatown mission of Hitman: Absolution as a playable HITMAN 3 mission, exported with [NavKit](https://github.com/glacier-modding/NavKit).

## Files that are missing from this repository and its releases

**The mod does not work as downloaded.** The files converted from Hitman: Absolution are left out, and you have to make them from your own copy of the game:

| Files | What they are |
| --- | --- |
| `.PRIM` | Models |
| `.TEXT`, `.TEXD` | Textures |
| `.ALOC` | Collision |
| `.MJBA`, `.MRTN` | Animations |

All of them belong in `content/base`.

### How to make them

You need Hitman: Absolution, HITMAN 3, Blender, Simple Mod Framework v3, and [NavKit](https://github.com/glacier-modding/NavKit/releases) v4.16.0 or later: earlier versions don't make the animations.

The NavKit scene that the mod was made from is [kingofchinatown.nav.json](https://github.com/dbierek/HM3Absolution/blob/main/kingofchinatown.nav.json), in this repository.

1. Put the mod's folder in the `Mods` folder of Simple Mod Framework.
2. In NavKit's settings, set the HITMAN, Absolution and Blender paths.
3. Open `kingofchinatown.nav.json` in NavKit (**File > Open**).
4. Use **File > Export HITMAN 3 Mod Resources for Scene** and choose the mod's folder, the one with `manifest.json` in it. NavKit writes the missing files to `content/base` and keeps those that are already there.
5. Deploy the mod with Simple Mod Framework.
