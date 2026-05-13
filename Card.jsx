function Card (props){
    return(
     <div
     style={{
        border: "2px solid white",
        width: "220px",
        padding: "20px",
        borderRadius: "10px",
        textAlign: "center",
        margin:"30px,"
     }}
     >
    <img src={props.image} 
    alt="product"
    width="150" 
    />
<h2>{props.name}</h2>
<h3>Price:{props.price}</h3>

</div>
);
}
export default Card;