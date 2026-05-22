import React, { useState } from 'react';
import API from '../services/api';
import Swal from 'sweetalert2';

function StudentForm() {

    const [formData, setFormData] = useState({
        first_name:'',
        last_name:'',
        email:'',
        age:''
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
                '/students',
                formData
            );

            Swal.fire(
                'Success',
                'Student Added Successfully',
                'success'
            );

            setFormData({
                first_name:'',
                last_name:'',
                email:'',
                age:''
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

            <div className='row'>

                <div className='col-md-3'>
                    <input
                        type='text'
                        name='first_name'
                        placeholder='First Name'
                        className='form-control'
                        value={formData.first_name}
                        onChange={handleChange}
                    />
                </div>

                <div className='col-md-3'>
                    <input
                        type='text'
                        name='last_name'
                        placeholder='Last Name'
                        className='form-control'
                        value={formData.last_name}
                        onChange={handleChange}
                    />
                </div>

                <div className='col-md-3'>
                    <input
                        type='email'
                        name='email'
                        placeholder='Email'
                        className='form-control'
                        value={formData.email}
                        onChange={handleChange}
                    />
                </div>

                <div className='col-md-2'>
                    <input
                        type='number'
                        name='age'
                        placeholder='Age'
                        className='form-control'
                        value={formData.age}
                        onChange={handleChange}
                    />
                </div>

                <div className='col-md-1'>
                    <button
                        className='btn btn-primary'
                        type='submit'
                    >
                        Add
                    </button>
                </div>

            </div>

        </form>
    );
}

export default StudentForm;