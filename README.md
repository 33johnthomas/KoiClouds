# KoiClouds / TetraChessdron

KoiClouds is a fork of `deletednumbers/TetraChessdron`, a two-player console chess variant played on a three-dimensional, tetrahedron-shaped section of an 8×8×8 coordinate cube.

The original game is written in C# and .NET 6. Players enter three-digit coordinates for a piece's location and destination. For example, `111` refers to coordinate `(1, 1, 1)`.

## Browser preview

A phone-friendly visual preview of the board is in `docs/`. It displays the playable coordinate cells and the pieces from the original starting setup.

The preview lets you:

- select an X coordinate layer
- choose a piece
- choose a destination
- flip the Y/Z board view
- reset the starting position

> **Prototype limitation:** The browser preview is not yet connected to the original C# rules. It does not validate move legality, detect check or checkmate, or enforce a win condition.

## Publish with GitHub Pages

The `browser-game` branch includes `.github/workflows/pages.yml`.

1. Open the repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, select **GitHub Actions**.
4. Open **Actions** and allow workflows if GitHub requests permission.
5. After a successful deployment, open the site shown by Pages.

The expected project-site address is:

```text
https://33johnthomas.github.io/KoiClouds/
