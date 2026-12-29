# Conditions for shared modules

Modules come in through a pull request, and only that way. One pull request adds or changes one module. A check looks at the conditions marked with ✔︎, then the owner of this repository reads the module before it is added.

## 1. The files ✔︎

Every module has the same four files, with these names, in this place:

| Path | What it is |
| --- | --- |
| `modules/<id>/manifest.json` | name, author, description, category, icon and settings |
| `modules/<id>/module.js` | the code |
| `modules/<id>/icon.svg` | the icon: 96×96, a white shape on a coloured tile |
| `modules/<id>/preview.png` | the preview: 576×144, one picture of the display |

- `<id>` is lowercase letters, digits and dashes, such as `people-in-space`. It stays the same for later versions.
- There are no other files and no folders inside.
- You don't make `icon.svg` and `preview.png` by hand. The DevPixel app writes them when an agent calls `share_module`: the icon from `icon` in the manifest, the preview from the module's `preview()`. `icon.svg` must match the manifest.
- A pull request changes nothing outside its module's folder.

## 2. The manifest ✔︎

- `name`: up to 24 characters. `author`: the GitHub username that opens the pull request, not another name. It stays the same when somebody else repairs the module.
- `description`: one line in English, up to 140 characters. The module itself may speak any language; if it does, say which in the pull request.
- `category`: such as Science, Finance, Travel, Sports or Fun.
- `icon`: a colour and one SVG path on a 24×24 grid.
- `refreshInterval` and `inputs`, as the app's guide describes.
- `showByItself` is optional: a `label` of up to 40 characters that says when the module comes to the display by itself, and `every`, 10 to 86400 seconds.
- `tr` is optional: the name, description and labels in Turkish, as the app's guide describes. In the code, `LANGUAGE` is `"en"` or `"tr"`.

## 3. The code

- ✔︎ It defines `render(config)` and `preview(config)`.
- The preview needs no internet and always looks the same.
- ✔︎ It uses no `eval` and is not minified.
- A person can read and follow it. It loads no code from the internet.
- It works at once with its default settings, and shows something calm without internet.
- It is readable from across a desk, in a second.
- If it shows by itself, it does so only for real news, and once for each. ✔︎ It defines `news(config)`.

## 4. The data

- ✔︎ Public addresses are `https://`.
- The source allows this use. Name it in the pull request.
- ✔︎ No key or password is in the files. Declare a `secret` input; the user fills it in. If the service takes the key in a header, send it there and not in the address: `httpGet(url, { "Authorization": "Bearer " + config.key })`.
- Ask rarely: once a minute at most, less often if the data changes slowly.
- Send nothing about the user anywhere, except what the module needs for what it shows, such as the city for the weather.

## 5. What doesn't belong here

- Anything personal: home addresses, private servers, account names as defaults.
- Logos, pictures and code that you may not pass on.
- Hate, sexual content, gambling, advertising, and anything meant to mislead.
- A second module that does the same as an existing one. Improve that one instead.

## 6. Changing a module

Only its author changes what a module does. Anybody may fix something that is broken; say what was wrong.

## 7. License

By opening a pull request you put the module under the [MIT license](LICENSE) and confirm that you may do so. Your GitHub username is public: it is the `author` in the manifest.

Do you want your module taken out again, or does one here break these conditions? [Open an issue](../../issues/new/choose).
