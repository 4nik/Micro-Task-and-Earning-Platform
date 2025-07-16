import React, { useContext } from 'react'
import DataContext from '../../context/DataProvider.jsx'

const ManageTasks = () => {
  const { tasks, deleteTask } = useContext(DataContext)

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Manage Tasks</h2>
      <div className="overflow-x-auto">
        <table className="table w-full">
          <thead>
            <tr>
              <th>#</th>
              <th>Title</th>
              <th>Category</th>
              <th>Required Workers</th>
              <th>Payable</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((t, idx) => (
              <tr key={t.id}>
                <td>{idx + 1}</td>
                <td>{t.title || t.name}</td>
                <td>{t.category || 'N/A'}</td>
                <td>{t.required_workers}</td>
                <td>{t.payable_amount}</td>
                <td>
                  <button onClick={() => deleteTask(t.id)} className="btn btn-error btn-xs">Delete</button>
                </td>
              </tr>
            ))}
            {tasks.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center">No tasks available</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default ManageTasks 