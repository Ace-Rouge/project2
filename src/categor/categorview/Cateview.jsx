import React, { useEffect, useState } from 'react'
import './cateview.css'
import axios from 'axios'
import baseurl from '../../apa'
import EditNoteIcon from '@mui/icons-material/EditNote';
import DeleteIcon from '@mui/icons-material/Delete';
import Cedit from './Cedit';

const Cateview = () => {
    var [categorydetails, setCategorydetails] = useState([])
    var [update,setUpdate]=useState(false)
    var[selectedvalue,setSelectedvalue]=useState()

    useEffect(() => {

        axios.get(baseurl + "/category/categoryview")
            .then((response) => {
                console.log(response.data)
                setCategorydetails(response.data)
            })
            .catch((err) => {
                console.log(err)

            })
    }, [])



    const updatestatus=(id)=>{
        console.log(id)
        axios.put(baseurl+"/category/updatestatus/"+id)
        .then((response)=>{
            alert ("record saved")
             setCategorydetails(
                categorydetails.map((item) =>
                    item._id === id
                        ? { ...item, status: "Inactive" }
                        : item
                )
            );

            
        })
        .catch((err)=>{
             console.log(err)
              

        })
    }


const updatevalues=(value)=>{
    setSelectedvalue(value);
    setUpdate(true);
}



var result=
<div>

            <div class="container">
                <h2>Category Details</h2>

                <table>
                    <thead>
                        <tr>
                            <th>Category Code</th>
                            <th>Category Name</th>
                            <th>Status</th>
                            <th>EDIT</th>
                            <th>DELETE</th>
                        </tr>
                    </thead>
                    <tbody>
                        {categorydetails.map((value, index) => (
                            <tr key={index}>
                                <td>{value.ccode}</td>
                                <td>{value.cname}</td>
                                <td>{value.status}</td>
                                <td><EditNoteIcon style={{ color: 'blue' }} onClick={()=>{updatevalues(value)}}/></td>
                                <td ><DeleteIcon style={{ color: 'black' }} onClick={()=>{updatestatus(value._id)}}/></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

        </div>


if (update)
{
    result=<Cedit data={selectedvalue} />
}
    return (
        result

        
    )
}

export default Cateview
