import React, { useContext } from 'react'
import DataContext from '../../context/DataProvider.jsx'

const MyTasks = () => {
    const { tasks, deleteTask } = useContext(DataContext)

    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">My Tasks</h1>
            {tasks.length === 0 ? (
                <p>No tasks added yet.</p>
            ) : (
                <div className="overflow-x-auto">
                    <table className="table w-full">
                        <thead>
                            <tr>
                                <th>Title</th>
                                <th>Required Workers</th>
                                <th>Payable</th>
                                <th>Deadline</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {tasks.sort((a, b) => new Date(b.completion_date || 0) - new Date(a.completion_date || 0)).map(task => (
                                <tr key={task.id}>
                                    <td>{task.task_title}</td>
                                    <td>{task.required_workers}</td>
                                    <td>{task.payable_amount}</td>
                                    <td>{task.completion_date}</td>
                                    <td className="flex gap-2">
                                        <button className="btn btn-xs btn-outline" disabled>Update</button>
                                        <button onClick={() => deleteTask(task.id)} className="btn btn-xs btn-error text-white">Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    )
}

export default MyTasks 