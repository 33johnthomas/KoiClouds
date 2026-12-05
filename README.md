# KoiClouds / TetraChessdron

KoiClouds is a fork of `deletednumbers/TetraChessdron`, a two-player console chess variant played on a three-dimensional, tetrahedron-shaped section of a 8×8×8 cube.

The game is written in C# and .NET 6. Players enter three-digit coordinates for a piece's location and destination. For example, `111` refers to the coordinate `(1, 1, 1)`.

## How to play

Run the application, then:

1. Read the coordinates printed as `123` in the board output.
2. Enter the coordinate of the piece you want to move.
3. Enter the coordinate you want to move it to.
4. Players alternate turns. Player 1 moves pieces with uppercase-style abbreviations such as ` P ` and ` K `; Player 2 moves pieces with lowercase abbreviations.

The console uses colors to indicate selected, movable, capture, and blocked squares.

## Requirements

- .NET 6 SDK
- A terminal that supports console colors

## Run

From the repository root:

```bash
dotnet run --project TetraChessdron/TetraChessdron.csproj
```

To build the project without running it:

```bash
dotnet build TetraChessdron.sln
```

## Project structure

- `TetraChessdron.sln` — Visual Studio solution
- `TetraChessdron/TetraChessdron.csproj` — .NET 6 console project
- `TetraChessdron/Program.cs` — board setup, turn loop, piece movement, capture, check, promotion, and console rendering

## Current status

This is an experimental, work-in-progress implementation. The README and original application do not yet document every chess variant rule or provide automated tests.

## Original project

This repository is forked from:

- https://github.com/deletednumbers/TetraChessdron

## License

The project uses the MIT License. See `LICENSE.txt`.
