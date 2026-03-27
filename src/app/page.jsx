import Image from "next/image";
import Link from "next/link";
import Profile from "@/component/Profile";
import Navbar from "@/component/Navbar";
import Counter from "@/component/Counter";
import Bulb from "@/component/Bulb";
import GroceryList from "@/component/GroceryList";
import Movies from "@/component/Movies";
import Form from "@/component/Form";
import Rform from "@/component/Rform";

export default function Home() {
  return (
    <>
    <h1>Hello, world</h1>
    <div className="grid grid-cols-4 gap-5">
      <Profile name="Loveth" age={19} gender="Female" Phone="08167358361" src="/buhari.jpg"/>
      <Profile name="Mercy" age={19} gender="Female" Phone="08167358361" src="/buhari.jpg"/>
      <Profile name="raymond" age={19} gender="Female" Phone="08167358361" src="/buhari.jpg"/>
      <Profile name="collins" age={19} gender="Female" Phone="08167358361" src="/buhari.jpg"/>
      <Profile name="Anabel" age={19} gender="Female" Phone="08167358361" src="/buhari.jpg"/>
      <Profile name="Grace" age={19} gender="Female" Phone="08167358361" src="/buhari.jpg"/>
      <Profile name="Favour" age={19} gender="Female" Phone="08167358361" src="/buhari.jpg"/>
      <Profile name="Love" age={19} gender="Female" Phone="08167358361" src="/buhari.jpg"/>
      <Profile name="Angel" age={19} gender="Female" Phone="08167358361" src="/buhari.jpg"/>
      </div>

      <Counter/>
      <Bulb/>
      <GroceryList/>
      <Movies/>
      <Form/>
      <Rform/>
</>
    
  );
}
