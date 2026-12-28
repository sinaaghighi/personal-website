# Contributing

## Report a problem

Open an issue. Describe what you expected, what happened instead and how to repeat it.

## Change the code

1. Create a branch for one topic, such as `fix-menu-overflow`.
2. Make the change and run `npm run check` and `npm run build`.
3. Open a pull request that says what changes and why.

Each commit holds one change. The message starts with a verb and a capital letter, has no prefix
and no full stop:

```text
Add header component
Fix menu overflow on mobile
```

Write comments and names in English.

## Translate the interface

1. Open `locales/fa.po`, `locales/fr.po` or `locales/de.po` in a text editor or in
   [Poedit](https://poedit.net).
2. Follow the terms in [docs/glossary.md](docs/glossary.md).
3. Run `npm run check:messages`.

When the code has new strings, `npm run i18n:extract` adds them to every file.

## Translate content

Every folder in `src/content/` holds one Markdown file per language. Keep the headings, their order
and their anchors the same in all files.

In Persian, use a zero-width non-joiner where the spelling needs one: «می‌شود» and «زبان‌ها».

## License

Code is accepted under GPL-3.0-or-later, and texts under CC BY-SA 4.0.
