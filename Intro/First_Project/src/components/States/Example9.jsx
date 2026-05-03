import React, { useState } from 'react'

let Example9 = () => {

    let [product, setProduct] = useState([
        {
            id: 1,
            title: "Essence Mascara Lash Princess",
            price: 120,
            rating: 3,
            img: "https://cdn.dummyjson.com/product-images/beauty/red-lipstick/1.webp"
        },
        {
            id: 2,
            title: "Eyeshadow Palette with Mirror",
            price: 150,
            rating: 4.5,
            img: "https://cdn.dummyjson.com/product-images/beauty/eyeshadow-palette-with-mirror/1.webp"
        },
        {
            id: 3,
            title: "Powder Canister",
            price: 180,
            rating: 3.5,
            img: "https://cdn.dummyjson.com/product-images/beauty/powder-canister/1.webp"
        },
        {
            id: 4,
            title: "Red Lipstick",
            price: 200,
            rating: 5,
            img: "https://cdn.dummyjson.com/product-images/beauty/red-lipstick/1.webp"
        },
        {
            id: 5,
            title: "Red Nail Polish",
            price: 120,
            rating: 3,
            img: "https://cdn.dummyjson.com/product-images/beauty/red-nail-polish/1.webp"
        },
    ])
    return (
        <>
            <center>
                <table border={2} >

                <th>id</th>
                <th>title</th>
                <th>price</th>
                <th>rating</th>
                <th>img</th>
                {
                    product.map((ele) => {
                        return (
                            <tr>
                                <td>{ele.id}</td>
                                <td>{ele.title}</td>
                                <td>{ele.price}</td>
                                <td>{ele.rating}</td>
                                <td>
                                    <img src={ele.img} width="50" />
                                </td>
                            </tr>
                        )
                    })
                }
            </table>
            </center>
        </>
    )
}

export default Example9