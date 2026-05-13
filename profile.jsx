function Profile () {
    const name = "Naira";
    const age = 20;

    function message(){
        return"React Beginner";
    }
return(
    <div
    style={{
        border: "2px solid white",
        width: "200px",
        margin: "40px auto",
        padding: "20px",
        textAlign: "center",
        borderRadius: "10px",
    }}
    >
<img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300" 
     alt="profile"
     width="140"
     
     />
    
<h1>{name}</h1>
<h2>Age: {age}</h2>
<p>{message()}</p>

    </div>
);
}
export default Profile;