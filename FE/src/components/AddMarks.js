import React, { useState } from 'react';
import API from '../services/api';
import Swal from 'sweetalert2';

function AddMarks({ studentId }) {

    const [formData, setFormData] = useState({
        subject:'',
        marks:''
    });

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]:e.target.value
        });
    };

    const handleSubmit = async(e) => {

        e.preventDefault();

        try {

            await API.post(
                `/students/${studentId}/marks`,
                formData
            );

            Swal.fire(
                'Success',
                'Marks Added Successfully',
                'success'
            );

            setFormData({
                subject:'',
                marks:''
            });

        } catch(error){

            Swal.fire(
                'Error',
                error.message,
                'error'
            );
        }
    };

    return (

        <form onSubmit={handleSubmit}>

            <div className='row mt-3'>

                <div className='col-md-5'>

                    <input
                        type='text'
                        name='subject'
                        placeholder='Subject'
                        className='form-control'
                        value={formData.subject}
                        onChange={handleChange}
                    />

                </div>

                <div className='col-md-5'>

                    <input
                        type='number'
                        name='marks'
                        placeholder='Marks'
                        className='form-control'
                        value={formData.marks}
                        onChange={handleChange}
                    />

                </div>

                <div className='col-md-2'>

                    <button
                        type='submit'
                        className='btn btn-success'
                    >
                        Add Marks
                    </button>

                </div>

            </div>

        </form>
    );
}

export default AddMarks;