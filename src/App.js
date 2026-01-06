import Header from "./components/Header";
import Card from "./components/Card"
import TodoContainer from "./components/TodoContainer";

function App() {
  return (
    <div className="bg-black p-16">
      <div className="bg-white p-14 border rounded-md">
        {/* Header */}
        <Header />

        {/* Card (place, Date and time, App details) */}
        <div className="flex justify-between gap-8 my-5 flex-wrap">
        <Card bgcolor={"#6D28D9"} title={"23"} subtitle={"Bangalore"}/>
        <Card bgcolor={"#EF6F6C"} title={"January-6"} subtitle={"7:44PM"}/>
        <Card bgcolor={"#FDE68A"} title={"Built using React"} subtitle={"By Sivasankaran."}/>
        </div>
        {/* To do Container */}
          <TodoContainer />
    </div>
        </div>

  
    
  );
}

export default App;
