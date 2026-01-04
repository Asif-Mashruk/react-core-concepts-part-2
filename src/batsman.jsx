import { useState } from "react"

export default function Batsman(){
    const [runs,setRuns] = useState(0);
    const [sixes,setSixes] =useState(0);

    const handleSingle =()=>{
        const updatedRuns = runs + 1;
        setRuns(updatedRuns);
    }
    const handleSix =() =>{
        const updatedRuns = runs + 6;
        setRuns(updatedRuns);
        const updateSixes = sixes + 1;
        setSixes(updateSixes);
    }
    const handleFour =() =>{
        const updatedRuns = runs + 4;
        setRuns(updatedRuns);
    }
    return(
        <div>
            <h3>Player : Bangla Batsman</h3>
            {
                runs > 50 && <p>Congratulations you have scored a half century</p>

                
            }
            <h1>Score : {runs} sixes : {sixes}</h1>
            <button onClick={handleSingle}>Singles</button>
            <button onClick={handleFour}>Four</button>
            <button onClick={handleSix}>Six</button>

        </div>
    )
}