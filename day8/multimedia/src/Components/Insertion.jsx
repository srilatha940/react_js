import wav from "../Image/waves.jfif"
import tr from "../Image/tree.jfif"
import audio from "../Audio/Audio2.mp3"
import vid from "../Video/Video2.mp4"
import data from "../Components/JSON DATA/Data.json"

function Insertion() {
    return (
        <>
            <h1>Inserting Image from Public Folder</h1>
            <img src="img1.jfif" alt="" width='300' height="200" />
            <img src="greenary.jfif" alt="" width='300' height="200" style={{ marginLeft: "30px" }} />

            <h1>Image adding through ES6 way</h1>
            <img src={wav} alt="" width='300' />
            <img src={tr} alt="" width='300' height="200" style={{ marginLeft: "30px" }} />

            <h1>Audio inserting through public folder</h1>
            <audio src="Audio1.mp3" controls ></audio>

            <h1>Audio inserting through ES6 way</h1>
            <audio src={audio} controls></audio>

            <h1>Inserting Video through Public folder</h1>
            <video src="Video1.mp4" width="355" controls></video>
            <h1>Inserting Video through ES6 way</h1>
            <video src={vid} wid='300' height='200' controls></video>

             <div style={{ display: "flex" }}>
                {
                    data.map((data) => (
                        <div key={data.id} style={{ color: "palevioletred",textAlign:"center", padding: "10px", marginLeft: "200px", backgroundColor: "lightblue", border: "2px solid palevioletred", marginTop: "20px", height: "150px", width: "150px" }}>
                            <p>{data.name}</p>
                            <p>{data.email}</p>
                            <p>{data.password}</p>
                            <p>{data.mobileno}</p>
                        </div>

                    ))
                }

            </div>

        </>


    )
}
export default Insertion;
