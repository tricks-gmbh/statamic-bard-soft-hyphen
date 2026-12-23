# Bard Soft Hyphen

> Insert and see soft hyphens (`&shy;`) in Statamic's Bard editor.

Long compound words such as *Donaudampfschiffahrtsgesellschaftskapitän* break layouts, especially on small screens. A soft hyphen (U+00AD) tells the browser where a word may be split. It is invisible until the browser actually breaks the line there, which makes it hard to work with in an editor.

This addon gives editors a toolbar button to insert soft hyphens and marks every soft hyphen in the text with a small **SHY** label, so they can see where words may break.

![Soft hyphens marked in the Bard editor](https://raw.githubusercontent.com/tricks-gmbh/statamic-bard-soft-hyphen/main/docs/screenshot-editor.png)

![Long words breaking at soft hyphens on a small screen](https://raw.githubusercontent.com/tricks-gmbh/statamic-bard-soft-hyphen/main/docs/screenshot-frontend.png)

## Features

- **SHY toolbar button** inserts a soft hyphen at the cursor.
- **Visible markers** label every soft hyphen in the editor, including ones pasted from Word or other sources.
- **Clean output**: the real U+00AD character is stored. No placeholder characters, no entity codes, no template changes needed. Works with Antlers and Blade.
- Dark mode support.
- English and German translations.

## Requirements

- Statamic 6
- PHP 8.3 or later

## Installation

```bash
composer require tricks/bard-soft-hyphen
```

The control panel assets are published automatically. If they are missing, publish them manually:

```bash
php artisan vendor:publish --tag=bard-soft-hyphen --force
```

## Usage

Enable the **SHY** button for a Bard field in the blueprint editor:

![SHY button in the Bard button configuration](https://raw.githubusercontent.com/tricks-gmbh/statamic-bard-soft-hyphen/main/docs/screenshot-toolbar.png)

Or add `softhyphen` to the field's `buttons` in YAML:

```yaml
-
  handle: content
  field:
    type: bard
    buttons:
      - bold
      - italic
      - softhyphen
```

Place the cursor inside a word and click **SHY** to insert a soft hyphen. The markers are shown in every Bard field, even where the button is not enabled, so soft hyphens that already exist in your content are always visible.

The markers only exist in the control panel. On the frontend the soft hyphen behaves like any other soft hyphen: invisible, unless the browser breaks the word at that point.

Backspace and Delete remove a soft hyphen like any other character.

## Limitations

- Markers and the button are available in Bard fields only, not in Text or Textarea fields.
- Soft hyphens are inserted manually. The addon does not hyphenate text automatically.

## Development

```bash
npm install
npm run build   # or: npm run dev
composer install
vendor/bin/phpunit
```

The built assets in `public/build` are committed so the addon works without a build step after installation.

## Changelog

See [CHANGELOG.md](https://github.com/tricks-gmbh/statamic-bard-soft-hyphen/blob/main/CHANGELOG.md).

## Support

Found a bug or have a question? Please [open an issue on GitHub](https://github.com/tricks-gmbh/statamic-bard-soft-hyphen/issues). Support is provided by the community and the maintainers on a best-effort basis.

## Credits

Developed by [tricks GmbH](https://tricks.de).

## License

MIT. See [LICENSE.md](https://github.com/tricks-gmbh/statamic-bard-soft-hyphen/blob/main/LICENSE.md).
