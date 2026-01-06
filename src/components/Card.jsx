function Card(props)
{


        return(
        <div style={{backgroundColor:props.bgcolor}} className="px-10 py-6 border rounded-md text-center flex-grow">
            <h1 className="text-2xl font-medium">{props.title}</h1>
            <h1>{props.subtitle}</h1>
        </div>
        )


}


export default Card