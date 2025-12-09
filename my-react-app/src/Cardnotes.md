import profile from './assets/profile.jpeg'
function Card(){
    return(
        <div className="card">
 <img className="card-image" src={profile} alt="Profile Picture"></img>
 <h2 className="title">Akhil</h2>
 <p className="sub">I make hell my self everyday</p>
            </div>

    );

}
export default Card