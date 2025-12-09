function List(props){

    const category = props.category;
    const itemList = props.items;
   // fruits.sort((a, b) => b.name.localeCompare(a.name));
   //fruits.sort((a, b) =>a.calories - b.calories);//Numeric order

   //const lowCalFruits = fruits.filter(fruit=>fruit.calories > 100);
   //fruits.sort((a, b) =>b.calories - a.calories);
    const listItems = itemList.map(item => <li key={item.name}>{item.name}: &nbsp; <b>{item.calories}</b></li>);

return(<>
<h3>{category}</h3>
<ol>{listItems}</ol>
</>
 
)

    
    
}
export default List