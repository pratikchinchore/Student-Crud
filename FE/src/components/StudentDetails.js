import React, {
    useEffect,
    useState
} from 'react';

import API from '../services/api';
import AddMarks from './AddMarks';

function StudentDetails({ studentId }) {

    const [student, setStudent] =
        useState([]);

    const fetchStudent = async() => {

        const response =
            await API.get(
                `/students/${studentId}`
            );

        setStudent(response.data.data);
    };

    useEffect(() => {
        fetchStudent();
    }, []);

    return (

        <div className='mt-4'>

            <h4>Student Marks</h4>

            <table className='table table-bordered'>

                <thead>

                    <tr>
                        <th>Subject</th>
                        <th>Marks</th>
                    </tr>

                </thead>

                <tbody>

                    {
                        student.map((item, index) => (

                            <tr key={index}>

                                <td>
                                    {item.subject}
                                </td>

                                <td>
                                    {item.marks}
                                </td>

                            </tr>
                        ))
                    }

                </tbody>

            </table>

            <AddMarks studentId={studentId} />

        </div>
    );
}

export default StudentDetails;