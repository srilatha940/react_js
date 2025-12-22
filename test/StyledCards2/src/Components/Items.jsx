import ch from "../assets/charminar.jfif"
import gcd from "../assets/Golcondafort.jfif"
import golden from "../assets/goldentemple.jfif"
import gate from "../assets/indiagate.jpg"
import red from "../assets/Redfort.jfif"
import taj from "../assets/Tajmahal.jfif"
import araku from "../assets/araku.jfif"
import ayodya from "../assets/ayodya.jfif"
import jaganath from "../assets/jaganath.jfif"
import somnath from "../assets/somnath.jfif"
// import badrinath from "../assets/bardinath.jfif"
import ladakh from "../assets/ladakh.jfif"
import lotustemple from "../assets/lotustemple.jfif"
import "./Styles.css"
function Items() {

    return (
        <div>
            <h1 className="tour">TOURIST PLACES</h1>
            <div className="char">
                <h1 > CHARMINAR</h1>
                <img src={ch} height="180px" width="250px" />
                <p style={{ width: "250px" }}>Charminar is a historic monument located in Hyderabad, Telangana.

                    The structure is famous for its four grand arches and minarets.
                    {/* It represents the rich Indo-Islamic architecture. */}
                    Charminar is a major tourist attraction in South India.</p>
            </div>
            <div className="char">
                <h1>GOLCONDA FORT</h1>
                <img src={gcd} height="180px" width="250px" />
                <p style={{ width: "250px" }} >Golconda Fort is a massive fort located near Hyderabad.

                    The fort is known for its advanced acoustics system.
                    {/* It played an important role in diamond trade history. */}
                    The fort offers a stunning view of the surrounding city.</p>
            </div>
            <div className="char">
                <h1>GOLDEN TEMPLE</h1>
                <img src={golden} height="180px" width="250px" />
                <p >The Golden Temple is located in Amritsar, Punjab.
                    It is the holiest shrine of Sikhism.
                    {/* The temple is covered with gold and surrounded by a sacred lake. */}
                    People from all religions are welcome here.
                    It symbolizes peace, equality.</p>
            </div>

            <div className="char">
                <h1 >INDIA GATE</h1>
                <img src={gate} height="180px" width="250px" />
                <p >India Gate is a war memorial located in New Delhi.
                    It was built in honor of Indian soldiers.
                    The monument was designed by Sir Edwin Lutyens.
                    {/* Names of soldiers are inscribed on its walls. */}
                    It is a popular tourist and picnic spot.</p>
            </div>
            <div className="char">
                <h1 >RED FORT</h1>
                <img src={red} height="180px" width="250px" />
                <p >The Red Fort is located in Delhi.
                    It was built by Mughal Emperor Shah Jahan.
                    The fort is made of red sandstone.
                    {/* It served as the main residence of Mughal emperors. */}
                    Every year, Independence Day is celebrated here.</p>
            </div>
            <div className="char">
                <h1>TAJ MAHAL</h1>
                <img src={taj} height="180px" width="250px" />
                <p >The Taj Mahal is located in Agra, Uttar Pradesh.
                    {/* It was built by Shah Jahan in memory of Mumtaz Mahal. */}
                    The monument is made of white marble.
                    It is one of the Seven Wonders of the World.
                    The Taj Mahal symbolizes eternal love.</p>
            </div>
            <div className="char">
                <h1>ARAKU VALLEY</h1>
                <img src={araku} height="180px" width="250px" />
                <p >Araku Valley is a scenic hill station in Andhra Pradesh.
                    It is famous for its coffee plantations.
                    {/* The valley is surrounded by hills and forests. */}
                    It has a pleasant climate throughout the year.
                    It is a popular destination for nature lovers.</p>
            </div>
            <div className="char">
                <h1>AYODHYA TEMPLE</h1>
                <img src={ayodya} height="180px" width="250px" />
                <p >Ayodhya Temple is located in Ayodhya, Uttar Pradesh.

                    The temple holds great religious significance.
                    Millions of devotees visit every year.
                    {/* It is believed to be the birthplace of Lord Rama. */}
                    It represents India’s spiritual heritage.</p>
            </div>
            <div className="char">
                <h1 >LADAKH</h1>
                <img src={ladakh} height="180px" width="250px" />
                <p >Ladakh is a cold desert region in northern India.
                    It is famous for mountains and monasteries.
                    {/* The region offers breathtaking landscapes. */}
                    Ladakh attracts tourists from all over the world.</p>
            </div>
            <div className="char">
                <h1>LOTUS TEMPLE</h1>
                <img src={lotustemple} height="180px" width="250px" />
                <p >The Lotus Temple is located in New Delhi.
                    It is shaped like a blooming lotus flower.
                    {/* The temple belongs to the Baháʼí Faith. */}
                    People of all religions can meditate here.
                    It is known for its peaceful environment.</p>
            </div>
            <div className="char">
                <h1>JAGANATH TEMPLE</h1>
                <img src={jaganath} height="180px" width="250px" />
                <p >Jagannath Temple is located in Puri, Odisha.
                    It is dedicated to Lord Jagannath.
                    {/* The temple is famous for Rath Yatra festival. */}
                    It is one of the Char Dham pilgrimage sites.
                    Millions of devotees visit every year.</p>
            </div>
            <div className="char">
                <h1>SOMNATH TEMPLE</h1>
                <img src={somnath} height="180px" width="250px" />
                <p >Somnath Temple is located in Gujarat.
                    It is dedicated to Lord Shiva.
                    {/* The temple is one of the twelve Jyotirlingas. */}
                    It has been rebuilt several times in history.
                    Somnath symbolizes faith and resilience.</p>
            </div>

        </div>
    )
}
export default Items;