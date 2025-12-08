import Header from "./Header";
import Footer from "./Footer";
import List from "./List";
import Card from "./Card";
import Students from "./Students";
import Counter from "./Counter";

function App() {
    return(
        <div>

           <Header/>
           <Footer/>
           <List/>
           <Students name="Ekata Gurung" age="19" isStudent="True"></Students>
           <Counter/>
           <Card/>
           <Footer/>
        </div>
    );
}

export default App;