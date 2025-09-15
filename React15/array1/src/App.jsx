const fruitlist = ['apple', 'bannana', 'cherry'];

function App(){
  return(
    <>
    <ul>
      {fruitlist.map((fruit, index, array)=>{
        return(
          <li>Number:{fruit}, Index{index}, Array{array}</li>
        )
      })}
    </ul>
    </>
  );
}
export default App;