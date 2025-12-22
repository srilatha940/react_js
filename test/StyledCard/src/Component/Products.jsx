import "./Products.css"
function Products(){
    const items=[{
        Prod_name:"Bag",
        price:"500",
        color:"blue"
    },
    {
        Prod_name:"Bottle",
        price:"200",
        color:"black"
    },
    {
        Prod_name:"watch",
        price:"1000",
        color:"Purple"        
    }
]
    return(
        items.map((product)=>(
            <div className="prod">
            <h1 style={{color:"green",backgroundColor:"lightseagreen"}}>{product.Prod_name}</h1>
            <h2 style={{color:"red",backgroundColor:"palegreen"}}>{product.price}</h2>
            <h2 style={{color:"blue",backgroundColor:"pink"}}>{product.color}</h2>
            </div>
        ))
    )
}
export default Products;