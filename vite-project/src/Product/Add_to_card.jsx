import { useState, useEffect } from "react";

function Add_to_card() {
    const [count, setCount] = useState(0);
    const handleAdd = () => setCount(0);
    const handleIncrement = () => setCount((prev) => prev + 1);
    const handleDecrement = () => setCount((prev) => (prev > 0 ? prev - 1 : 0))

    // for api

    // store api data
    const [products, setProducts] = useState([])
    // store loading status
    const [loading, setLoading] = useState(true);

    // Fetch API data
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await fetch(
                    "https://fakestoreapi.com/products"
                )

                if (!response.ok) {
                    throw new Error("Failed to fetch products")
                }


                const data = await response.json();

                // store API data in store
                setProducts(data)
            }
            catch (error) {
                console.log("Error :", error)
            }
            finally {
                setLoading(false);
            }
        }
        fetchProducts()


    }, [])
    // 4. Loading condition
    if (loading) {
        return <h2>Loading products...</h2>;
    }





    return (

        <>

            <button onClick={handleIncrement}>Increase + </button>
            <button onClick={handleDecrement}>Decrease - </button>
            <button onClick={handleAdd}>Add to card</button>
            <h3>No. of product : {count}</h3>

            <div>
                <h1>My Store</h1>

                <div className="products">
                    {products.map((product) => (
                        <div className="product-card" key={product.id}>

                            <img
                                src={product.image}
                                alt={product.title}
                            />

                            <h3>{product.title}</h3>

                            <p>${product.price}</p>

                            <p>{product.category}</p>

                            {/* <button>Buy Now</button> */}
                            <button onClick={handleAdd}>Add to Cart</button>
                            <button onClick={handleIncrement}> + </button>
                            <button onClick={handleDecrement}> - </button>

                        </div>
                    ))}
                </div>
            </div>



        </>
    )
}

export default Add_to_card