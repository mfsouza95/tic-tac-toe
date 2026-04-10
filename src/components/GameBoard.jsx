export default function GameBoard({ onSelectPlayer, board }){
    // const [gameBoard, setGameBoard] = useState(initialGameBoard);

    // function handleSelectedSquare(rowIndex, colIndex){
    //     setGameBoard((prevGameBoard)=>{
    //         const updatedGameBoard = [...prevGameBoard.map(innerArray => [...innerArray])];
    //         updatedGameBoard[rowIndex][colIndex] = activePlayerSymbol;
    //         return updatedGameBoard;
    //     });

    //     onSelectPlayer();
    // }

    return(
        <ol id="game-board">
            {board.map((row, rowIndex)=> <li key = {rowIndex}>
                <ol>
                    {row.map((playerSymbol, colIndex) => (
                        <li key = {colIndex}>
                            <button onClick={()=>{onSelectPlayer(rowIndex, colIndex)}} disabled={playerSymbol !== null}>
                                {playerSymbol}
                            </button>
                        </li>
                    ))}
                </ol>
            </li>)}
        </ol>
    );


}