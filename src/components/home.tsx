import Card from '../common/card';
import Navbar from './navbar'
import "./home.css"
function Home() {
    return (
        <>
            <Navbar />
            <div className="main-card">
                <Card className="" children={"Hello"} />
            </div>
        </>
    )
}

export default Home;

