# pi-vi-exit

Vim-style exit commands for the [Pi coding agent](https://github.com/earendil-works/pi).

## What it adds

| Command | Behavior |
| --- | --- |
| `:q` | Quit Pi immediately |
| `:wq` | Ask for a session name, set it, then quit |
| `:wq <name>` | Set the session name to `<name>`, then quit (no prompt) |
| `/exit` | Same as `:q` |
| `/exit-and-save` | Same as `:wq` |

The session name is what appears in the session selector, so `:wq` lets you
name the session before leaving and find it later with `pi --resume`.

## Install

Copy `index.ts` into your global extensions directory:

```bash
mkdir -p ~/.pi/agent/extensions/pi-vi-exit
cp index.ts ~/.pi/agent/extensions/pi-vi-exit/index.ts
```

Or install directly from GitHub:

```bash
pi install git:github.com/mimiteto/pi-vi-exit
```

Or for a quick test without installing:

```bash
pi -e /path/to/pi-vi-exit/index.ts
```

After installing into an auto-discovered location, you can also hot-reload
with `/reload` inside a running Pi session.

## Usage

Just type `:q` or `:wq` in the editor, like in vim. `:wq` opens a small prompt
where you can type (or confirm) the session name; pressing Escape cancels the
prompt but still exits, matching vim semantics.

## License

MIT