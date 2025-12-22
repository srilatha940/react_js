function Listrendering2(){
    const products=[{
        "name":"Kurthis",
        "price":1500
    },
    {
        "name":"Trousers",
        "price":2000
    },
    {
        "name":"Chudidhars",
        "price":2500
    }    
]
    return(
        products.map((product)=>(
            <>
            <h1 style={{color:"darkolivegreen",backgroundColor:"lightseagreen",textAlign:"center",padding:"10px"}}>{product.name}</h1>
            <h2 style={{color:"lightgreen",backgroundColor:"black",textAlign:"center",padding:"10px"}}>{product.price}</h2>
            </>
        ))
    )
}
export default Listrendering2;