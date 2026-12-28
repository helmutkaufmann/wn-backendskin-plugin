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

The skin needs the PHP library `mexitek/phpcolors`. Winter.TailwindUI brings it along, so nothing is missing while
that plugin is only disabled. Before **removing** Winter.TailwindUI, or on a site that never had it, make the library
a requirement of the project, otherwise the backend stops working:

```bash
composer require mexitek/phpcolors:^1.0
```

Never enable both skins at once. The permissions for dark mode and menu position have their own names in this skin
(`mercator.backendskin.manage_own_appearance.*`), so grant them again to administrators or roles that had the ones
of Winter.TailwindUI. Superusers are not affected.

To switch back:

```bash
php artisan plugin:disable Mercator.BackendSkin
php artisan plugin:enable Winter.TailwindUI
php artisan cache:clear
```

Settings can be overridden in `config/mercator/backendskin/config.php`.

## Versions

Copied from Winter.TailwindUI 1.2.1; own versions start at 1.3.0. Fixes made to Winter.TailwindUI since then are not
included automatically.

## Credits and licences

Copyright (c) 2026 Helmut Kaufmann (software@mercator.li). MIT, see [LICENSE](LICENSE).

- Based on [Winter.TailwindUI](https://github.com/wintercms/wn-tailwindui-plugin), copyright (c) 2022
  [Winter CMS](https://wintercms.com), MIT.
- [Public Sans](https://github.com/uswds/public-sans) and [Mulish](https://github.com/googlefonts/mulish),
  SIL Open Font License 1.1, see [`assets/fonts`](assets/fonts). The fonts are served by your own site.
