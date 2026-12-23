# Change Log

All notable changes to the **Lara Extension Pack** extension will be documented in this file.

----

## 1.1.0

### Added

- Laravel (`laravel.vscode-laravel`): the official Laravel extension. It needs PHP 8.2 or later.
- Alpine.js IntelliSense (`pcbowers.alpine-intellisense`): replaces the extension with the same name by Adrian Wilczyński.

### Removed

Replaced by the official Laravel extension:

- Laravel Extra Intellisense (`amiralizadeh9480.laravel-extra-intellisense`)
- Laravel goto view (`codingyu.laravel-goto-view`)
- laravel-goto-components (`naoray.laravel-goto-components`)
- Laravel Create View (`glitchbl.laravel-create-view`)
- Livewire Language Support (`cierra.livewire-vscode`)

Replaced by other extensions in the pack, or by VS Code:

- Alpine.js IntelliSense (`adrianwilczynski.alpine-js-intellisense`): not updated since 2020.
- PHP IntelliSense (`zobo.php-intellisense`): PHP Intelephense does the same, and recommends not using both.
- Laravel Blade (`amirmarmul.laravel-blade-vscode`): Laravel Blade Snippets and Laravel Blade formatter do the same.
- Headwind (`heybourn.headwind`): not updated since 2020. Laravel Blade formatter can sort Tailwind CSS classes.
- DotENV (`mikestead.dotenv`): VS Code supports `.env` files since version 1.106.

No longer useful:

- Bootstrap 4, Font awesome 4, Font Awesome 5 Free & Pro snippets (`thekalinga.bootstrap4-vscode`): not updated since 2019.

VS Code does not uninstall these extensions when the pack is updated. Uninstall them by hand if you no longer need them.

### Changed

- Requires VS Code 1.106 or later.
- The README lists the extensions by purpose, without the badges that stopped working.
- GitHub Actions checks that the README and the pack have the same extensions, and that all of them are in the Marketplace.

## 1.0.1

New icon and banner.

## 1.0.0

Initial release.