import { useState } from 'react';
import GameBoard from "./components/GameBoard"
import Player from "./components/Player"
import Log from './components/Log';
import { WINNING_COMBINATIONS } from './winning-combinations';
import GameOver from './components/GameOver';

const PLAYERS = {
  X: 'Murilo',
  O: 'Emilly'
};

const INITIAL_GAME_BOARD = [
    [null, null, null],
    [null, null, null],
    [null, null, null],
];

function deriveActivePlayer(gameTurns){
  let currentPlayer = 'X';
  
  if(gameTurns.length > 0 && gameTurns[0].player === 'X'){
    currentPlayer = 'O'
  }  

  return currentPlayer;
}

function deriveGameBoard(logInfo){
  let gameBoard = [...INITIAL_GAME_BOARD.map(array => [...array])];

  for (const turn of logInfo) {
      const { square, player } = turn;
      const { row, col, } = square;

      gameBoard[row][col] = player;
  }

  return gameBoard;
}

function deriveWinner(gameBoard, players){
  let winner = null;
  
  for (const combinations of WINNING_COMBINATIONS){
    const firstSquareSymbol = gameBoard[combinations[0].row] [combinations[0].column];
    const secondSquareSymbol = gameBoard[combinations[1].row] [combinations[1].column];
    const thirdSquareSymbol = gameBoard[combinations[2].row] [combinations[2].column];

    if (firstSquareSymbol && 
      firstSquareSymbol === secondSquareSymbol && 
      firstSquareSymbol === thirdSquareSymbol
    ){
      winner = players[firstSquareSymbol];
    } 
  }

  return winner;
}

function App() {
  // const [activePlayer, setActivePlayer] = useState('X');
  // const [hasWinner, setHasWinner] = useState(false);
  const [logInfo, setLogInfo] = useState([]);
  const [players, setPlayers] = useState(PLAYERS);
  
  const activePlayer = deriveActivePlayer(logInfo);

  const gameBoard = deriveGameBoard(logInfo);

  const winner = deriveWinner(gameBoard, players);

  const hasDraw = logInfo.length === 9 && !winner;

  function handleSwitch(rowIndex, colIndex){
    // setActivePlayer((currentPlayer)=> currentPlayer === 'X' ? 'O' : 'X');
    setLogInfo(prevTurns => {
      const currentPlayer = deriveActivePlayer(prevTurns);

      const updatedTurns = [
        { square:{row: rowIndex, col: colIndex}, player: currentPlayer}, ...prevTurns
      ];

      return updatedTurns;
    });
  }

  function handleRestart (){
    setLogInfo([]);
  }

  function handlePlayerNameChange(symbol, newName){
    setPlayers(prevPlayers => {
      return{
        ...prevPlayers,
        [symbol]: newName
      };
    });
  }  

  return (
    <main>
      <div id='game-container'>
        <ol id='players' className='highlight-player'>
          <Player 
          initialName={PLAYERS.X}
          symbol = 'X' 
          isActive = {activePlayer === 'X'}
          onChangeName = {handlePlayerNameChange}
          />
          <Player 
          initialName={PLAYERS.O}
          symbol = 'O' 
          isActive={activePlayer === 'O'}
          onChangeName = {handlePlayerNameChange}
          />
        </ol>
        {(winner || hasDraw) && <GameOver  winner = {winner} onRestart={handleRestart}/>}
        <GameBoard onSelectPlayer={handleSwitch} board = {gameBoard}/>
      </div>
      <Log turns = {logInfo}/>
    </main>
  )
}

export default App
