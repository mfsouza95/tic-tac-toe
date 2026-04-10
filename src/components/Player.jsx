import { useState } from "react";

export default function Player({initialName, symbol, isActive, onChangeName}){
    const [isEditing, setIsEditing] = useState(false);
    const [playerName, setPlayerName] = useState(initialName);

    function handleEdit(){
        //setIsEditing(!isEditing); not the best
        //setIsEditing(isEditing ? false : true); not the best
        setIsEditing((editing)=>!editing); //the best

        if (isEditing){
            onChangeName(symbol, playerName);
        }
    }    
    
    function handleNameChange(event){
        console.log(event);
        setPlayerName(event.target.value);
    }

    let namePlayer = ''

    if (!isEditing){
        namePlayer = <span className="player-name">{playerName}</span>
    } else {
        namePlayer = <input type="text" value={playerName} required onChange={handleNameChange}/>
    }   

    return(
        <li className={isActive ? 'active' : undefined}>
            <span className="player">
                {namePlayer}
                <span className="player-simbol">{symbol}</span>
            </span>
            <button onClick={()=> handleEdit()}>{!isEditing ? 'Edit': 'Save'}</button>
        </li>

    );
}