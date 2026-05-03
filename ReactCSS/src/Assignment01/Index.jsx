import React, { useEffect, useState } from 'react'
import index from "./index.module.css"

const Index = () => {

    const [product, setProduct] = useState([])

    useEffect(() => {
        fetch("https://dummyjson.com/products")
            .then((res) => res.json())
            .then((res) => {
                setProduct(res.products)
                console.log(res)
            })
    }, [])

    return (
        <>
            {
                product.length > 0 ? (
                   <center>
                     <div >

                        <table border="1">
                            <thead>
                                <tr>
                                    <th>id</th>
                                    <th>title</th>
                                    <th>price</th>
                                    <th>category</th>
                                    <th>rating</th>
                                    <th>image</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    product.map((ele, index) => {
                                        return (
                                            <>
                                                <tr key={index}>
                                                    <td>{ele.id}</td>
                                                    <td>{ele.title}</td>
                                                    <td>{ele.price}</td>
                                                    <td>{ele.category}</td>
                                                    <td>{ele.rating}</td>
                                                    <td>
                                                        <img src={ele.images[0]} alt={ele.title} width="50" />
                                                    </td>
                                                </tr>
                                            </>
                                        )
                                    })
                                }

                            </tbody>
                        </table>

                    </div>
                   </center>
                ) : (
                    <div id={index.mainBox}>
                        <div id={index.animationBox}>
                            <div className={index.loader}></div>
                        </div>
                    </div>
                )
            }
        </>
    )
}

export default Index