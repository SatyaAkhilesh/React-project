
function Student(props){
return(
    <div className="student">
    <p>Name:{props.name}</p>
    <p>Age: {props.age}</p>
    </div>
);
}

Student.prototypes = {

}
export default Student