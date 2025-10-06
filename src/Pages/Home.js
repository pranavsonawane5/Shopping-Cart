//render choice items
import { useEffect, useState} from 'react';
import HomeItem from "../Components/HomeItem";
const Home = () => {

    const [data, setData] = useState('')
    //const [error, setError] = useState(false)

    const getData=()=>{

        fetch('./data.json',
        {
          headers : { 
            'Content-Type': 'application/json',
            'Accept': 'application/json'
           }
        }
        )
        .then((res) => {
            return res.json();
        })
        .then((jsonData) => {
            setData(jsonData)
        })
        .catch((e) => {
            console.log(e)
        })

    }

    useEffect (() => {
        getData()
    }, [])

    return ( 
        <div>
            <h1 className='text-center'>GoCarting</h1>
            {data && Object.keys(data).length>0 &&
                <div>
                    {Object.keys(data).map((choice, i) => {
                        return <HomeItem {...{'type': choice, 'description': data[choice].description, bg: i%2===0 ? 'dark': 'info', text: i%2===0 ? 'white': 'black'}}  key = {i}/>
                    })}
                </div>
                
            }
        </div>
    );
}
 
export default Home;

