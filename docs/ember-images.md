# Hardline app images

The landing page uses English and Spanish iPhone simulator captures from
[app PR #26](https://github.com/proyecto-legendario/75-hard-challenge/pull/26),
commit `e697db24796ce77a69a48c1fa2131079ea0690b7`. The app repo's
`store/README.md` explains how to reproduce the demo session.

## Files in `site/images/`

- The 1320 × 2868 PNGs are byte-for-byte copies from
  `store/screenshots/captures/`. Each locale (`en` and `es`) has
  `today-light`, `today-dark`, `progress-dark`, `strict-light` and
  `dayend-light`. Today shows Day 21 of the first attempt. Two of six tasks
  are complete and the day ends at 1 AM. Progress shows 20 completed days.
- Each `widget-dark.png` comes from the same locale's `home-dark.png`.
  The medium widget starts 114 px from the left and 282 px from the top.
  Its 1092 × 510 crop matches `store/screenshots/slides.html`. Round the
  image corners with `border-radius: 8% / 17.13%` to hide the wallpaper.
- `icon.svg` is the original dark six-line checkmark from
  `assets/design-concepts/icono-oscuro.svg`.

## Refresh the assets

Run these commands from the landing worktree on macOS with the app repo
in the adjacent directory. Set `ref` to the desired app commit. If the Home
Screen layout changes, check the widget bounds before updating the crop.

```sh
set -e
ref=e697db24796ce77a69a48c1fa2131079ea0690b7
for lang in en es; do
  for view in today-light today-dark progress-dark strict-light dayend-light; do
    name="$lang-$view.png"
    git -C ../75-hard-challenge show "${ref}:store/screenshots/captures/$name" > "site/images/$name"
  done
  widget="site/images/$lang-widget-dark.png"
  git -C ../75-hard-challenge show "${ref}:store/screenshots/captures/$lang-home-dark.png" > "$widget"
  sips --cropToHeightWidth 510 1092 --cropOffset 282 114 "$widget"
done
git -C ../75-hard-challenge show "${ref}:assets/design-concepts/icono-oscuro.svg" > site/images/icon.svg
sips --getProperty pixelWidth --getProperty pixelHeight site/images/*.png
```
