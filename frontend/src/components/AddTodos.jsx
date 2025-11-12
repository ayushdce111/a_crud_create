import React, { useState } from 'react';

import useADD from './useADD.jsx';

const AddTodos = ({setData,data}) => {

    const {formData, formSubmit} = useADD(setData,data);

    

  return (
    <>
    <h2>Add Here</h2>
    <hr/>
        <form onSubmit={formSubmit}>
            <input type='text' placeholder='title goes here . . . ' onChange={formData} name="title"/>

            <input type='date' onChange={formData} name="createdOn"/>

            <select onChange={formData} name='status'>
                <option>Select Status</option>
                <option>Done</option>
                <option>Pending</option>
                <option>Skipped</option>
            </select>

            <button>Submit</button>

        </form>
    
    </>
  )
}

export default AddTodos