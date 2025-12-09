//import Card from "./Card";

//import Button from "./Button/Button.jsx";
//import Student from "./Student.jsx";
//import UserGreeting from "./UserGreetings.md";
import List from "./List.jsx"

function App() {

  
const fruits = [{id:1, name:"apple", calories:95}, {id:2, name:"orange", calories:45}, {id:3, name:"banana", calories:105}, {id:4, name:"coconut", calories:159}, {id:5, name:"pineapple", calories:37}];
  
const vegetables = [{id:6, name:"potatoes", calories:95}, {id:7, name:"Eggplant", calories:45}, {id:8, name:"Okra", calories:105}, {id:9, name:"corn", calories:159}, {id:10, name:"potato", calories:37}];

    return(
      <>
      <List items={fruits} category="Fruits"/>
      <List items={fruits} category="Vegetables"/>
      </>
   
      

);
  

}

export default App
