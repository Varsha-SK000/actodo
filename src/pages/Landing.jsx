import { useLocation } from "react-router-dom"
import Header from "../components/Header";
import Card from "../components/Card";
import TodoContainer from "../components/TodoContainer";

function Landing() {
    const data = useLocation()
    console.log(data.state.user)
    console.log()
    return (
        <div className="bg-black p-16">
      <div className="bg-[#EFEFEF] p-10 boader rounded-md">
        {/* Header */}
        <Header username={data.state.user}></Header>
         {/* Card */}
        <div className="flex justify-between gap-7 my-5 flex-wrap">
          <Card bgcolor={"#8772DA"} title={"23"} subtitle={"Chennai"}></Card>
          <Card bgcolor={"#FD6663"} title={"September"} subtitle={"12:57"}></Card>
          <Card bgcolor={"#FCA201"} title={"Built Using"} subtitle={"React"}></Card>
        </div>
         {/* Todocontainer */}
        <TodoContainer></TodoContainer>
      </div>
    </div>
    )
}

export default Landing