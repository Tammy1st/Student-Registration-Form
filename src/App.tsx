import { useState } from 'react'

const App = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    course: ""
  })

  const [errors, setErrors] = useState({})
  const [entries, setEntries] = useState([])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }))
  }

  const validate = () => {
    const newErrors = {}
    if (!formData.name.trim())
      newErrors.name = "Name is required."
    if (!formData.email.includes("@") || !formData.email.includes(".")) {
      newErrors.email = "Email must contain @ and a dot (.)";}
    if (!formData.course)
      newErrors.course = "Please select a course.";
    return newErrors
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    setEntries(prevEntries => [...prevEntries, formData])
    setFormData({ name: "", email: "", course: "" })
    setErrors({})
  }

  const deleteStudent = (id) => {
    setEntries(entries.filter(entry => entry.id !== id));
  };

  return (
    <div className="flex justify-center">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-xs justify-center width: var(--container-xs); /* 20rem (320px) */">
        <input type="hidden" name="id" value={`${crypto.randomUUID()}`} />
        <input className="border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500" name="name" value={formData.name} onChange={handleChange} placeholder="Student Name" />
        {errors.name && (
          <p className="text-red-500">{errors.name}</p>
        )}
        <input className="border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500" name="email" value={formData.email} onChange={handleChange} placeholder="Email Address" />
        {errors.email && (
          <p className="text-red-500">{errors.email}</p>
        )}
        <select className="border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500" name="course" value={formData.course} onChange={handleChange}>
          <option value="">Select a course</option>
          <option value="react">React</option>
          <option value="javascript">JavaScript</option>
          <option value="typescript">TypeScript</option>
        </select>
        {errors.course && (
          <p className="text-red-500">{errors.course}</p>
        )}
        <button className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600" type="submit">Submit</button>
      </form>
      <div className="flex gap-4 p-4">
        {entries.map((entry, index) => (
          <div key={entry.id} className="border rounded-lg p-4 mb-3">
            <button
              type="button"
              onClick={() => deleteStudent(entry.id)}
              className="bg-red-500 text-white px-4 py-2 rounded-lg mt-3 hover:bg-red-600"
            >
              Delete Entry
            </button>
            < p > ID: {entry.id}</p >
            < p > Name: {entry.name}</p >
            <p>Email: {entry.email}</p>
            <p>Course: {entry.course}</p>
          </div>

        ))}
      </div>
    </div>
  );
}

export default App