# Rules for shared modules

One pull request adds or changes one module. The owner of this repository reads it before it is added.

## The files

A module is a folder `modules/<id>/` with exactly these files:

| file | what it is |
| --- | --- |
| `manifest.json` | name, author, description, category, icon, settings |
| `module.js` | the code |
| `preview.png` | the picture for the list |

The DevPixel app writes all three when an agent calls `share_module`. The id is lowercase letters, digits and dashes, such as `people-in-space`, and stays the same for later versions.

## What a module needs

- **It works at once.** It shows something sensible with its default settings, and something calm without internet.
- **It is readable** from across a desk, in a second.
- **It has an icon** that its author or agent drew, and a `preview()`.
- **It says what it does.** `description` is one line in English. The module itself may speak any language; if it does, say which in the pull request.
- **Its code can be read.** No minified or scrambled code, no `eval`, no code loaded from the internet.

## Data

- Use public `https://` addresses that allow this use, and name the source in the pull request.
- Ask rarely: once a minute at most, less often if the data changes slowly.
- Never put a key or password into the files. Declare a `secret` input; the user fills it in.
- Send nothing about the user anywhere, except what the module needs for what it shows, such as the city for the weather.

## What doesn't belong here

- Anything personal: home addresses, private servers, account names as defaults.
- Logos, pictures and code that you may not pass on.
- Hate, sexual content, gambling, advertising, and anything meant to mislead.
- A second module that does the same as an existing one. Improve that one instead.

## Changing a module

Only its author changes what a module does. Anybody may fix something that is broken; say what was wrong.

## License

By opening a pull request you put the module under the [MIT license](LICENSE) and confirm that you may do so. Your GitHub account and the `author` name in the manifest are public.

Do you want your module taken out again, or does one here break these rules? [Open an issue](../../issues/new/choose).
