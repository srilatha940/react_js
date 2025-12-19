import sp from "../assets/saipallavi.jpg"
import sp_ from "../assets/saipallavi2.jpg"
import vid from "../assets/video.mp4"
function Media(){
    return(
        <>
        <h1>Sai Pallavi</h1>
        <img src={sp} height="500px" width="400px"/>
        <img src={sp_} height="500px" width="400px"/>
        <video src={vid} width="800px"/>
        </>
    )
}
export default Media;