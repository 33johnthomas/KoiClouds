(() => {
  'use strict';

  const boardGrid = document.getElementById('board-grid');
  const layerTabs = document.getElementById('layer-tabs');
  const layerCaption = document.getElementById('layer-caption');
  const turnLabel = document.querySelector('#turn-indicator span:last-child');
  const moveTitle = document.getElementById('move-title');
  const moveHelp = document.getElementById('move-help');
  const statusMessage = document.getElementById('status-message');
  const coordinateDisplay = document.getElementById('coordinate-display');
  const resetButton = document.getElementById('reset-button');
  const flipButton = document.getElementById('flip-button');

  const initialPieces = {
    '111': 'R', '122': 'N', '133': 'B', '144': 'Q',
    '155': 'K', '166': 'B', '177': 'N', '188': 'R',

    '212': 'P', '221': 'P', '223': 'P', '232': 'P',
    '234': 'P', '243': 'P', '245': 'P', '254': 'P',
    '256': 'P', '265': 'P', '267': 'P', '276': 'P',
    '278': 'P', '287': 'P',

    '818': 'r', '827': 'n', '836': 'b', '845': 'k',
    '854': 'q', '863': 'b', '872': 'n', '881': 'r',

    '717': 'p', '726': 'p', '728': 'p', '735': 'p',
    '737': 'p', '744': 'p', '746': 'p', '753': 'p',
    '755': 'p', '762': 'p', '764': 'p', '771': 'p',
    '773': 'p', '782': 'p'
  };

  const playable = new Set();

  for (let tx = 0; tx < 8; tx += 1) {
    for (let ty = 0; ty < 8; ty += 1) {
      for (let tz = 0; tz < 8; tz += 1) {
        const x = tx + tz + 1;
        const y = ty + tz + 1;
        const z = tx + ty + 1;

        if (x < 9 && y < 9 && z < 9 && x + y + z < 18) {
          playable.add(`${x}${y}${z}`);
        }
      }
    }
  }

  const state = {
    pieces: { ...initialPieces },
    layer: 1,
    selected: null,
    from: null,
    to: null,
    playerOneTurn: true,
    flipped: false
  };

  function pieceName(piece) {
    const names = {
      K: 'King',
      Q: 'Queen',
      R: 'Rook',
      B: 'Bishop',
      N: 'Knight',
      P: 'Pawn'
    };

    return names[piece.toUpperCase()] || 'piece';
  }

  function setStatus(message) {
    statusMessage.textContent = message;
  }

  function updateMovePanel() {
    const values = coordinateDisplay.querySelectorAll('strong');
    const from = values[0];
    const to = values[1];

    from.textContent = state.from || '---';
    to.textContent = state.to || '---';

    turnLabel.textContent = state.playerOneTurn
      ? 'Player 1 to move'
      : 'Player 2 to move';

    if (state.selected) {
      const piece = state.pieces[state.selected];
      moveTitle.textContent = `${pieceName(piece)} selected`;
      moveHelp.textContent =
        `${pieceName(piece)} at coordinate ${state.selected}. ` +
        'Tap an empty square or another piece to preview a move.';
    } else {
      moveTitle.textContent = 'Choose a piece';
      moveHelp.textContent =
        'Select one of your pieces on the board to see its coordinate.';
    }
  }

  function chooseSquare(coordinate) {
    const piece = state.pieces[coordinate];

    if (!state.selected) {
      if (!piece) {
        setStatus('Choose a square that contains a piece.');
        return;
      }

      state.selected = coordinate;
      state.from = coordinate;
      state.to = null;
      state.layer = Number(coordinate[0]);

      setStatus(
        `Selected ${pieceName(piece)} at ${coordinate}. ` +
        'Now choose a destination.'
      );

      render();
      return;
    }

    if (coordinate === state.selected) {
      state.selected = null;
      state.from = null;
      state.to = null;

      setStatus('Selection cleared. Tap a piece to begin.');
      render();
      return;
    }

    const movingPiece = state.pieces[state.selected];
    state.to = coordinate;

    if (piece) {
      setStatus(
        `Preview: ${pieceName(movingPiece)} ${state.selected} → ${coordinate}, ` +
        'replacing the piece there. This prototype does not check move legality.'
      );
    } else {
      setStatus(
        `Preview: ${pieceName(movingPiece)} ${state.selected} → ${coordinate}. ` +
        'This prototype does not check move legality.'
      );
    }

    delete state.pieces[state.selected];
    state.pieces[coordinate] = movingPiece;
    state.selected = null;
    state.playerOneTurn = !state.playerOneTurn;
    state.layer = Number(coordinate[0]);

    render();
  }

  function renderTabs() {
    layerTabs.replaceChildren();

    for (let layer = 1; layer <= 8; layer += 1) {
      const tab = document.createElement('button');

      tab.className = 'layer-tab';
      tab.type = 'button';
      tab.role = 'tab';
      tab.id = `layer-tab-${layer}`;
      tab.setAttribute('aria-selected', String(state.layer === layer));
      tab.setAttribute('aria-controls', 'board-grid');
      tab.setAttribute('aria-label', `Show X layer ${layer}`);
      tab.textContent = String(layer);

      tab.addEventListener('click', () => {
        state.layer = layer;
        state.selected = null;
        render();
      });

      layerTabs.append(tab);
    }
  }

  function renderBoard() {
    boardGrid.replaceChildren();
    boardGrid.setAttribute('aria-labelledby', `layer-tab-${state.layer}`);

    layerCaption.textContent =
      `X layer ${state.layer} · rows are Y coordinates · ` +
      'columns are Z coordinates';

    const ys = Array.from(
      { length: 8 },
      (_, index) => state.flipped ? index + 1 : 8 - index
    );

    const zs = Array.from(
      { length: 8 },
      (_, index) => state.flipped ? 8 - index : index + 1
    );

    for (const y of ys) {
      for (const z of zs) {
        const coordinate = `${state.layer}${y}${z}`;
        const square = document.createElement('button');

        square.type = 'button';
        square.className =
          `square${playable.has(coordinate) ? '' : ' invalid'}`;

        const piece = state.pieces[coordinate];

        const label = playable.has(coordinate)
          ? `Square ${coordinate}${piece ? `, ${pieceName(piece)}` : ', empty'}`
          : 'Outside the playable board';

        square.setAttribute('aria-label', label);

        if (!playable.has(coordinate)) {
          square.tabIndex = -1;
        } else {
          square.addEventListener('click', () => {
            chooseSquare(coordinate);
          });
        }

        if (state.selected === coordinate) {
          square.classList.add('selected');
        }

        if (state.from === coordinate || state.to === coordinate) {
          square.classList.add('last-move');
        }

        if (piece) {
          const token = document.createElement('span');

          const uppercase = piece.toUpperCase();
          token.className =
            `piece ${piece === uppercase ? 'white-piece' : 'black-piece'}`
            + (uppercase === 'N' ? ' knight-piece' : '');

          token.textContent = uppercase === 'N' ? 'N' : uppercase;
          token.setAttribute('aria-hidden', 'true');
          square.append(token);
        }

        const coordinateLabel = document.createElement('span');
        coordinateLabel.className = 'square-coordinate';
        coordinateLabel.textContent = coordinate;
        coordinateLabel.setAttribute('aria-hidden', 'true');
        square.append(coordinateLabel);

        boardGrid.append(square);
      }
    }
  }

  function render() {
    renderTabs();
    renderBoard();
    updateMovePanel();
  }

  resetButton.addEventListener('click', () => {
    state.pieces = { ...initialPieces };
    state.layer = 1;
    state.selected = null;
    state.from = null;
    state.to = null;
    state.playerOneTurn = true;

    setStatus('Starting position restored. Tap a piece to begin.');
    render();
  });

  flipButton.addEventListener('click', () => {
    state.flipped = !state.flipped;

    flipButton.setAttribute(
      'aria-pressed',
      String(state.flipped)
    );

    flipButton.textContent =
      state.flipped ? 'Unflip view' : 'Flip view';

    renderBoard();
  });

  render();
})();
