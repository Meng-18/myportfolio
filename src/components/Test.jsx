const products = ["apple", "SamSung", "Huawei"];

export function Test(){
    return(
        <>
            <h1>This is product list</h1>
            <ul>
                {products.map((product) => (
                    <li key={product}>{product}</li>
                ))}
            </ul>
        </>
    )
}

export function Header(){
    return(
    <>
        <h1>This is header</h1>
        <div>Im meng</div>
    </>
    )
}
