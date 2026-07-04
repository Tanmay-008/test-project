import { useEffect, useState } from 'react'
import './App.css'
import axios from 'axios'

function App() {

  const [data, setdata] = useState()

  useEffect(() => {
    axios.get("http:http://187.127.188.142:3000/api/hello").then((res) => {
      setdata(res.data)
    }).catch((err) => {
      console.log(err)
    })

  }, [])

  return (
    <>
      <div>
        <h1>
          tanmay shirbhayye : {data}
        </h1>
      </div>
    </>
  )
}

export default App
