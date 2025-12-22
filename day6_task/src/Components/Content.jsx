import bg from "../assets/bg-home.jpg"
function Content() {
    return (
        <div className="Container">
            <div className="pic">
                <img src={bg}></img>
            </div>

            <div className="matter">
                <p style={{color:"gray",marginLeft:"100px"}}>NEW PRODUCT</p>
                <p style={{color:"palevioletred",fontSize:"20px",marginLeft:"100px"}}>The Twist of Healthy Yogurt</p>
                <p style={{color:"gray",marginLeft:"100px"}}>This website template has been designed by freewebsitetemplates.com for you, for free. You can replace all this text with your own text.</p>
            </div>
        </div>
    )
}
export default Content;