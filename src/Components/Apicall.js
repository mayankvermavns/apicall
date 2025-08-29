import { useState } from "react";
import axios from "axios";

function Apicall() {
    const [data, SetData] = useState();
    const Show = () => {
        const baseurl = `https://mayankvermavns.github.io/myjson/mathsquizzes.json`;
        axios.get(baseurl).then((Response) => {
            SetData(Response.data);
        })
            .catch(error => {
                console.log("error api");
            })
    }
    return (
        <div>
            <h1>
                CallApi Data
            </h1>
            <button onClick={Show}>Click</button>
            {data && (
                <pre>
                    {JSON.stringify(data, null, 2)}
                </pre>
            )}

        </div>
    )
}

export default Apicall;