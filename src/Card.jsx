import House from "./House.png"

function Card(){
    return(
        <div className="card">
            <img src={House} alt="Card-img" className="card-image"/> 
            <h2>WELCOME TO MY HOME</h2>
            <p><b>SNOWY DAY!!</b></p>
        </div>
    );
}

export default Card