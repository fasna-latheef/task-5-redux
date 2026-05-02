import { useState } from 'react'
import { Userdetails } from './users/userdetails'
import { userStore } from './store'
import {Provider} from 'react-redux'




function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Provider store={userStore}>
    <Userdetails/>
    </Provider>
     
    </>
  )
}

export default App
