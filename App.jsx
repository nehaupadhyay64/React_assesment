
import './App.css'
import Profile from './profile';
import Card from './Card';
import shoes from './assets/shoes.webp'
import Logic from './logic';

function App (){
  return(
    <div style={{margin: "30px",
    padding: "20px",
    }}
    >
      <h2 style={{fontSize: "30px"}}>
        My First React App
      </h2>
      <Profile/>
<hr />
<h1>Product Cards</h1>
    <div
    style={{
      display: "flex",
      gap: "20px",
    }}
    >
  <Card
    image={shoes}
    name = "Shoes"
    price = "₹2000"
   />

  <Card
    image="https://i.pinimg.com/736x/b7/5b/d5/b75bd58b5b548e2545f41c5da01d1e12.jpg"
    name="Watch"
    price="₹1500"
  />

    </div>
  <hr />
  <Logic/>
</div>
  );
}
export default App;