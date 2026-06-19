import React, { useState } from 'react'
import './page.css'
import axios from 'axios'
import baseurl from '../apa'


const Paaage = () => {
  var [inputs, setInputs] = useState({ "ccode": '', "cname": '', "status": 'Active' })

  const inputhandler = (e) => {

    const { name, value } = e.target
    setInputs((inputs) => ({ ...inputs, [name]: value }))
    // console.log(inputs)
  }


  const savedata = ((e) => {
    e.preventDefault();
    console.log(inputs)
    axios.post(baseurl + "/category/categorynew", inputs)
      .then((response) => {

        alert("record saved")
      })
      .catch((err) => {
        console.log("error")
      })

  })

  return (
    <div>
      <h2>Category Master</h2>

      <form>
        <label>Category Code</label><br />
        <input type="text" name="ccode" value={inputs.ccode} onChange={inputhandler} placeholder='Enter the category' /><br /><br />

        <label>Category Name</label><br />
        <input type="text" name="cname" value={inputs.cname} onChange={inputhandler} /><br /><br />

        <label>Status</label><br />
        <select name="status" value={inputs.status} onChange={inputhandler} >
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>

        <button type="submit" onClick={savedata}>Save</button>
      </form>

    </div>

  )
}

export default Paaage
