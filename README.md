# Glass Modpacks

Modpacks for [Glass Launcher](https://github.com/MDevSolutions/glass-launcher).

| Pack | Minecraft | About |
| --- | --- | --- |
| [Thermosphere](thermosphere) | 1.20.1, Forge | Tech-first skyblock with a long quest line |

## Playing

**In Glass Launcher:** open *Settings → Pack sources*, add `MDevSolutions/glass-modpacks`, then choose *GitHub* in *Discover*. New versions show up as updates.

**In another launcher:** download the newest `.zip` from the `releases` folder of the pack and import it as a CurseForge modpack.

The files contain the list of mods, configuration and quests, not the mods themselves. The launcher downloads those from CurseForge, so a free CurseForge API key is needed in Glass Launcher.

## Releasing a new version

Edit `<pack>/source`, then run:

```
python tools/release.py thermosphere 1.2.0 "What changed in this version."
```

It builds the zip and adds the version to `modpacks.json`. Commit and push. Never change a file that has already been released: its checksum is in the list.
