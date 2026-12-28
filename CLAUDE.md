# US motivation Shorts: this repository makes them

**First thing, every chat: read `START_HERE.md` and the files it lists.** It is the single source of truth for this channel.

- One channel only. Work only in this repository; never change the original `3d-cutout-shorts`.
- The character and the style are locked. No render without the user's consent. Full QA before showing anything.
- `git config core.hooksPath tools/hooks` switches the save lock on (no film files on GitHub). `bash inspector/setup.sh` does it too and installs the checker's tools.
- Finished work and new rules: commit and push to `main`, no pull request. After each film update `channels/motivation/STATUS.md` and `NOTES.md`.
- The user is not a programmer: simple English, short replies, one question at a time.

Render on the cloud (Playwright's Chromium is already there; about two minutes for 40 s):

    node tools/qa.mjs videos/<slug>
    node kit/flat2d/film.mjs stills videos/<slug> 3.6 5.2 11.8
    node kit/flat2d/film.mjs video videos/<slug>
