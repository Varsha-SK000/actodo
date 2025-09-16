function Card(props) {
    return (
            <div style={{ backgroundColor: props.bgcolor }} className="px-10 py-5 border rounded-md text-center flex-grow">
                <h1 className="font-medium text-2xl">{props.title}</h1>
                <p>{props.subtitle}</p>
            </div>

            // {/* <div style={{ backgroundColor: "#FD6663" }} className="px-10 py-5 border rounded-md text-center flex-grow">
            //     <h1 className="font-medium text-2xl">September</h1>
            //     <p>12:44</p>
            // </div>

            // <div style={{ backgroundColor: "#FCA201" }} className="px-10 py-5 border rounded-md text-center flex-grow">
            //     <h1 className="font-medium text-2xl">Built Using</h1>
            //     <p>React</p>
            // </div> */}

    )
}

export default Card