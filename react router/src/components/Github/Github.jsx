
import { useLoaderData } from 'react-router-dom'

function Github() {
    const data = useLoaderData()

    // const [data, setData] = useState([])
    // useEffect(() => {
    //  fetch('https://api.github.com/users/hiteshchoudhary')
    //  .then(response => response.json())
    //  .then(data => {
    //     console.log(data);
    //     setData(data)
    //  })
    // }, [])
    
  return (
    <div className='text-center m-4 bg-orange-500 border border-orange-500 rounded-xl text-black p-4 text-3xl'>Github followers: {data.followers}
    <img src={data.avatar_url} className='rounded-xl' alt="Git picture" width={300} />
    </div>
  )
}

export default Github

export const GithubInfoLoader = async () => {
    const response = await fetch('https://api.github.com/users/jalal1122')
    return response.json()
}