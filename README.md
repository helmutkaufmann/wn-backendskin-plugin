# Mercator Backend Skin

A backend skin for [Winter CMS](https://wintercms.com) 1.2, after the colours, shapes and fonts of the
[Winter UI kit v5](https://wintercms.com/experiment/ui-kit-5) design experiment. Not an official Winter project.

It is a copy of [Winter.TailwindUI](https://github.com/wintercms/wn-tailwindui-plugin) (MIT) with a style layer
on top ([`assets/theme.css`](assets/theme.css)), so it keeps the side or top menu, dark mode and user preferences.

**Early version.** Not every backend screen has been checked. The brand colours set under Branding settings
are overridden by the theme.

## Installation

Clone into `plugins/mercator/backendskin`, then switch off Winter.TailwindUI (only one skin may be active):

```bash
git clone https://github.com/helmutkaufmann/wn-backendskin-plugin.git plugins/mercator/backendskin
php artisan plugin:disable Winter.TailwindUI
php artisan winter:up
php artisan cache:clear
```

To switch back:

```bash
php artisan plugin:disable Mercator.BackendSkin
php artisan plugin:enable Winter.TailwindUI
php artisan cache:clear
```

Settings can be overridden in `config/mercator/backendskin/config.php`.

## Credits and licences

- Based on Winter.TailwindUI, MIT, see [LICENSE](LICENSE).
- [Public Sans](https://github.com/uswds/public-sans) and [Mulish](https://github.com/googlefonts/mulish),
  SIL Open Font License 1.1, see [`assets/fonts`](assets/fonts). The fonts are served by your own site.
