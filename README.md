# quenzvezda.github.io

Personal portfolio of **Rama Almer Felix**, served by GitHub Pages at <https://quenzvezda.github.io/>.

Plain HTML, CSS and a little JavaScript: no build step, no dependencies.

## Profile focus

The page has two views of the same profile:

| URL | View |
| --- | --- |
| `https://quenzvezda.github.io/` | Backend / .NET (default) |
| `https://quenzvezda.github.io/?focus=fullstack` | Full-Stack |

The switch changes the headline, summary, some experience bullets and the order of the projects.
Content that belongs to one view only carries `data-only="net"` or `data-only="fullstack"`;
project order comes from `data-order-net` and `data-order-fs` on each card.

## Run locally

```sh
python -m http.server 5510
```

Then open <http://localhost:5510>.
