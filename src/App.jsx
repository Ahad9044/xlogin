import { useState } from "react"


const App = () => {
  const [userInput, setUserInput] = useState("")
  const [passwordInput, setPasswordIput] = useState("")
  const [message, setMessage] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    if (userInput == "user" && passwordInput == "password") {
      setMessage(true)
    }
    else {
      setErrorMessage("Invalid username or password")
    }
  }
  return (
    <div>
      <h1 className="text-3xl"> 
         Login Page
      </h1>
      {
        (message) ?
          <div> <h1>Welcome , User </h1></div> : <div className=''>
            <form action="" onSubmit={handleSubmit}>
              <div>

                <label htmlFor="UserName">Username : </label>
                <input
                  type="text"
                  className="border m-4"
                  required
                  onChange={(e) => { setUserInput(e.target.value) }} />
              </div>
              <div>
                <label htmlFor="Password">Password : </label>
                <input type="text"
                  className="border m-4"
                  required
                  onChange={(e) => { setPasswordIput(e.target.value) }} />
              </div>
              {
                (errorMessage.length > 0) && <p className="text-red-500">

                  {errorMessage}
                </p>
              }
              <button className="border p-2 bg-gray-200 active:bg-gray-300 m-4 "> Submit</button>
            </form>
          </div>
      }
    </div>
  )
}

export default App
