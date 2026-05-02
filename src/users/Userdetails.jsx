import React from 'react'
import { useEffect } from 'react'
import{ useSelector }from 'react-redux'
import {useDispatch} from 'react-redux'
import { fetchUsers } from './Useractions'


export const Userdetails = () => {
    const {loading,data,errors}=useSelector((state)=>state)
    
    const dispatcher=useDispatch()
    useEffect(()=>{
      dispatcher ( fetchUsers())

    },[dispatcher]

    )
    console.log(useSelector((state) => state));
  return (
    <div>
        <h1>UserDetails</h1>
        {loading&&<p>Loading...</p>}
        {errors&&<p>Errors:{errors}</p>}
        {data&&data.map(u=><h3 key={u.id} >{u.id}.{u.name}</h3>)
            }


    </div>
  )
}
