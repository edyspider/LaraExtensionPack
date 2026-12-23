# Lara Extension Pack
 
![Lara Extension Pack](https://raw.githubusercontent.com/edyspider/LaraExtensionPack/main/img/banner.png)
 
This pack includes extensions to improve your PHP and Laravel development.
 
## Requirements
 
- `Visual Studio Code` 1.106 or later. Some of the included extensions may need a newer version.
- `PHP` 8.2 or later, for the official Laravel extension.
 
## Extensions
 
### PHP and Laravel
 
| Extension | Publisher | Purpose |
| --- | --- | --- |
| [Laravel](https://marketplace.visualstudio.com/items?itemName=laravel.vscode-laravel) | Laravel | Official extension: completion, diagnostics and links for routes, views, config and Livewire |
| [Laravel Artisan](https://marketplace.visualstudio.com/items?itemName=ryannaddy.laravel-artisan) | Ryan Naddy | Run Artisan commands from the editor |
| [Laravel Jump Controller](https://marketplace.visualstudio.com/items?itemName=pgl.laravel-jump-controller) | pgl | Go from a route to its controller |
| [Laravel Snippets](https://marketplace.visualstudio.com/items?itemName=onecentlin.laravel5-snippets) | Winnie Lin | Snippets for Laravel classes and facades |
| [PHP Debug](https://marketplace.visualstudio.com/items?itemName=xdebug.php-debug) | Xdebug | Debug PHP with Xdebug |
| [PHP Intelephense](https://marketplace.visualstudio.com/items?itemName=bmewburn.vscode-intelephense-client) | Ben Mewburn | PHP code intelligence |
 
### Blade
 
| Extension | Publisher | Purpose |
| --- | --- | --- |
| [Laravel Blade formatter](https://marketplace.visualstudio.com/items?itemName=shufo.vscode-blade-formatter) | Shuhei Hayashibara | Format Blade files |
| [Laravel Blade Snippets](https://marketplace.visualstudio.com/items?itemName=onecentlin.laravel-blade) | Winnie Lin | Blade snippets and syntax highlighting |
| [Laravel Blade Spacer](https://marketplace.visualstudio.com/items?itemName=austenc.laravel-blade-spacer) | Austen Cameron | Add the spaces inside Blade tags |
| [Laravel Blade Wrapper](https://marketplace.visualstudio.com/items?itemName=IHunte.laravel-blade-wrapper) | IHunte | Wrap the selection in a Blade directive |
 
### Frontend
 
| Extension | Publisher | Purpose |
| --- | --- | --- |
| [Alpine.js IntelliSense](https://marketplace.visualstudio.com/items?itemName=pcbowers.alpine-intellisense) | pcbowers | Alpine.js completion and highlighting |
| [HTML CSS Support](https://marketplace.visualstudio.com/items?itemName=ecmel.vscode-html-css) | ecmel | CSS class and id completion in HTML |
| [npm Intellisense](https://marketplace.visualstudio.com/items?itemName=christian-kohler.npm-intellisense) | Christian Kohler | Complete npm module names in imports |
| [Tailwind CSS IntelliSense](https://marketplace.visualstudio.com/items?itemName=bradlc.vscode-tailwindcss) | Tailwind Labs | Tailwind CSS completion and linting |
 
### Git
 
| Extension | Publisher | Purpose |
| --- | --- | --- |
| [Git Graph](https://marketplace.visualstudio.com/items?itemName=mhutchie.git-graph) | mhutchie | View the repository as a graph |
| [Git History](https://marketplace.visualstudio.com/items?itemName=donjayamanne.githistory) | Don Jayamanne | View the log, file history and comparisons |
| [GitHub Pull Requests](https://marketplace.visualstudio.com/items?itemName=GitHub.vscode-pull-request-github) | GitHub | Review pull requests and manage issues |
| [GitLens](https://marketplace.visualstudio.com/items?itemName=eamodio.gitlens) | GitKraken | Blame, history and comparisons in the editor |
 
## Recommended settings
 
- PHP Intelephense recommends disabling the built-in `PHP Language Features` extension. Search for `@builtin php` in the Extensions view.
- To sort Tailwind CSS classes when you format a Blade file, and to have the Alpine.js snippets in Blade files, add these lines to your `settings.json`:
 
```json
"bladeFormatter.format.sortTailwindcssClasses": true,
"alpine-intellisense.settings.languageScopes": "html,blade"
```
 
## Updating from an earlier version
 
VS Code installs the extensions that are new in the pack, but does not uninstall the ones that were removed.
See the [CHANGELOG](CHANGELOG.md) for the extensions you can uninstall by hand.
 
## Known Issues
 
See the [open issues](https://github.com/edyspider/LaraExtensionPack/issues) on GitHub.
 
## Release Notes
 
See the [CHANGELOG](CHANGELOG.md) for all versions.
 
## Authors
 
- [**EdySpider**](https://github.com/edyspider/)
 
See also the list of [contributors](https://github.com/edyspider/LaraExtensionPack/contributors) who participated in this project.
 
## License
 
- **[MIT license](https://github.com/edyspider/LaraExtensionPack/blob/main/LICENSE)**
- Copyright 2024-2026 &copy; [EdySpider](https://github.com/edyspider/)
 