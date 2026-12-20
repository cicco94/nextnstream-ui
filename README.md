# nextnstream-ui

`@cicco94/nextnstream-ui` is the **shared design library of NextNStream**: the one place for the colours, fonts and
components that the shell and every micro-frontend used to copy into their own code.

Each project installs it like any other npm dependency, with its own version, so the projects stay **independent**:
each one keeps its own repository, build and deploy, and moves to a new version of the library when it wants.

## What's inside

| | |
|---|---|
| `styles/tokens.css` | design tokens as CSS variables: `--nns-primary`, `--nns-surface`, `--nns-muted`, `--nns-radius`… |
| `styles/base.css` | tokens + the base page styles (box-sizing, font, background) |
| `<nns-card>` / `<a nnsCard>` | white card with border and rounded corners; `tone="muted"` for a card inside a card; on a link it lights up on hover |
| `[nnsEyebrow]` | the small uppercase label above a title or a value |
| `button[nnsButton]` / `a[nnsButton]` | buttons: primary (default), `"secondary"`, `"ghost"` |
| `<nns-grid min="280px">` | responsive grid: as many columns as fit, one column on phones |

## Use it in a project

1. `.npmrc` in the project (already there in the NextNStream repos):

   ```
   @cicco94:registry=https://npm.pkg.github.com
   ```

2. Install: `npm install @cicco94/nextnstream-ui`
3. Global styles, in `angular.json` → `styles`:

   ```json
   "styles": ["node_modules/@cicco94/nextnstream-ui/styles/base.css", "src/styles.css"]
   ```

   The shell loads them for the whole page; a micro-frontend loads them only when it runs standalone
   (inside the shell, the shell's copy applies).
4. Components:

   ```ts
   import { NnsCardComponent, NnsEyebrowComponent } from '@cicco94/nextnstream-ui';
   ```

   ```html
   <nns-card><h2 nnsEyebrow>Email</h2> hello@example.com</nns-card>
   ```

Native Federation shares it like Angular (`shareAll` with `singleton` and `strictVersion` in `federation.config.mjs`):
inside the shell, compatible versions are downloaded once; a micro-frontend whose version doesn't fit the shared one
(e.g. still on an older major) gets its own copy.

### Installing from GitHub Packages

GitHub Packages asks for a token even to install public packages:

- **On your computer**, once: create a *classic* personal access token with the `read:packages` scope
  (GitHub → Settings → Developer settings → Personal access tokens) and run

  ```
  npm login --scope=@cicco94 --auth-type=legacy --registry=https://npm.pkg.github.com
  ```

  (user: your GitHub username, password: the token). It is saved in your user `.npmrc`, never in the repositories.
- **In GitHub Actions** the workflow's `GITHUB_TOKEN` is enough, once the package allows it: on the package page
  → *Package settings* → *Manage Actions access*, add each repository that installs it with the *Read* role.

## Develop the library

```
npm install
npm test         # unit tests (Vitest)
npm run build    # builds the package in dist/ui
```

## Try changes locally before publishing

Build the package and pack it into a `.tgz` (it is ignored by git):

```powershell
cd C:\Users\cicco\Projects\nextnstream-ui
npm install
npm run build
npm pack .\dist\ui    # creates cicco94-nextnstream-ui-<version>.tgz here
```

Install it in every project, with the repositories side by side in the same folder (change the version in the
file name if needed):

```powershell
cd C:\Users\cicco\Projects
foreach ($r in 'nextnstream-shell','nextnstream-mfe-score-manager','nextnstream-mfe-contacts','nextnstream-mfe-observability','nextnstream-mfe-cv') {
  Push-Location $r; npm install --no-save ..\nextnstream-ui\cicco94-nextnstream-ui-1.0.0.tgz; Pop-Location
}
```

`--no-save` leaves `package.json` and `package-lock.json` untouched, so nothing of this ends up in a commit;
the next `npm install` / `npm ci` goes back to the published version.

Then start the whole platform, one window per project, and open http://localhost:4200:

```powershell
cd C:\Users\cicco\Projects
foreach ($r in 'nextnstream-mfe-score-manager','nextnstream-mfe-contacts','nextnstream-mfe-observability','nextnstream-mfe-cv','nextnstream-shell') {
  Start-Process powershell -ArgumentList '-NoExit', '-Command', "cd '$PWD\$r'; npm start"
}
```

## Release a new version

Versions follow [semantic versioning](https://semver.org): patch for fixes, minor for additions, major for changes
that can break the projects using it.

1. Change `version` in `projects/ui/package.json` (e.g. `1.1.0`) and merge it with a PR.
2. Tag the commit on main and push the tag:

   ```
   git checkout main; git pull
   git tag v1.1.0
   git push origin v1.1.0
   ```

The **Publish** workflow tests, builds and publishes it to GitHub Packages. Then, in each project:
`npm install @cicco94/nextnstream-ui@1.1.0` (or `@latest`), test, PR, deploy.

## Structure

```
projects/ui/
  package.json          # name, version and peer dependencies of the published package
  styles/               # tokens.css, base.css (copied as they are into the package)
  src/public-api.ts     # what the package exports
  src/lib/              # the components and their tests
.github/workflows/      # tests on every push / PR, publish on tags v*
```

