import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  
    const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const addNote = () => {
    if (title.trim() === "" || content.trim() === "") {
      alert("Please fill both fields!");
      return;
    }

    const newNote = { title, content };
    setNotes([...notes, newNote]);

    // Clear inputs
    setTitle("");
    setContent("");
  };

  return(

 <div className="w-full min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white shadow-lg rounded-lg w-full max-w-2xl p-6">
        <h1 className="text-3xl font-bold text-blue-700 mb-4">Notes App</h1>

        {/* Input for Note Title */}
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border border-blue-700 rounded-md px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          type="text"
          placeholder="Notes name"
        />

        {/* Textarea + Button */}
        <div className="flex flex-col">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full border border-blue-700 rounded-md px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            cols="40"
            rows="6"
            placeholder="Write your notes here..."
          ></textarea>
           <button
            onClick={addNote}
            className="bg-blue-600 text-white font-semibold px-5 py-2 rounded-md hover:bg-blue-700 transition duration-200"
          >
            Add New Task
          </button>
        </div>

        {/* Example category buttons */}
        <div  onClick={addNote}    className="mt-4 space-x-2">
          <button className="bg-red-300 text-white font-semibold px-5 py-2 rounded-xl hover:bg-blue-700 transition duration-200">
            Office Work
          </button>
          <button    className="bg-red-300 text-white font-semibold px-5 py-2 rounded-xl hover:bg-blue-700 transition duration-200">
            Classroom Lecture
          </button>
          <button    className="bg-red-300 text-white font-semibold px-5 py-2 rounded-xl hover:bg-blue-500 transition duration-200">
            Tuition Notes
          </button>
        </div>

        {/* Notes List */}
        <div className="mt-6 space-y-4">
          {notes.map((note, index) => (
            <div
              key={index}
              className="border border-blue-300 rounded-md p-4 shadow-sm bg-gray-50"
            >
              <h2 className="text-xl font-semibold text-blue-700">
                {note.title}
              </h2>
              <p className="text-gray-700 mt-2">{note.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}




export default App
