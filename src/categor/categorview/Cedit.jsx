import React, { useState } from 'react'
import './cedit.css'
import axios from 'axios'
import baseurl from '../../apa'
import { useNavigate } from 'react-router-dom'


const Cedit = (props) => {

    var [inputs, setInputs] = useState(props.data)
    const navigate=useNavigate()

    const inputhandler = (e) => {

        const { name, value } = e.target
        setInputs((inputs) => ({ ...inputs, [name]: value }))
        // console.log(inputs)
    }


    const updatedata = ((e) => {
        e.preventDefault();
        console.log(inputs)
        axios.put(baseurl + "/category/categoryedit/" + inputs._id, inputs)
            .then((response) => {

                alert("record updated")
                navigate('/c')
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

                <button type="submit" onClick={updatedata} >Save</button>
            </form>

        </div>

    )
}

export default Cedit
