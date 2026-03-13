import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaTrash } from "react-icons/fa";
import { FaEdit } from "react-icons/fa";
function App() {
  const [notes, setnotes] = useState([]);
  const [tittle, setittle] = useState("");
  const [description, setdescription] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:3000/data/", {
        tittle,
        description,
      });

      getNotes();

      setittle("");
      setdescription("");
    } catch (err) {
      console.log("Error while creating note", err);
    }
  };

  const getNotes = async () => {
    try {
      const res = await axios.get("http://localhost:3000/data/");
      setnotes(res.data.data);
    } catch (error) {
      console.log("Error fetching notes", error);
    }
  };
  const deleteNote = async (id)=>{
      try{
        await axios.delete(`http://localhost:3000/data/${id}`)
        getNotes()
      }catch(err){
        console.log("error in deleting")
      }
  }
  const updateNote = async (id) =>{
    try{
      await axios.patch(`http://localhost:3000/data/${id}`,{
        description
      })
    }catch(err){
      console("error in updating " , err)
    }
  }
  useEffect(() => {
    getNotes();
  }, []);
  useEffect(()=>{
     updateNote();
  })

  return (
    <main style={styles.container}>
      <h1 style={styles.heading}>Notes App</h1>

      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          placeholder="Add title"
          value={tittle}
          onChange={(e) => setittle(e.target.value)}
          style={styles.input}
        />

        <textarea
          placeholder="Write description..."
          value={description}
          onChange={(e) => setdescription(e.target.value)}
          style={styles.textarea}
        />

        <button style={styles.button}>Add Note</button>
      </form>

      <div style={styles.notes}>
        {notes.map((elem) => {
          return (
            <div key={elem._id} style={styles.note}>
              <h2>{elem.tittle}</h2>
              <p>{elem.description}</p>
              <div style={styles.actions}>

                <button
                  onClick={() => updateNote(elem._id)}
                  style={styles.editBtn}
                >
                  <FaEdit />
                </button>

                <button
                  onClick={() => deleteNote(elem._id)}
                  style={styles.deleteBtn}
                >
                  <FaTrash />
                </button>

              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}

const styles = {
  container: {
    maxWidth: "700px",
    margin: "40px auto",
    fontFamily: "Arial, sans-serif",
  },

  heading: {
    textAlign: "center",
    marginBottom: "30px",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    marginBottom: "30px",
  },

  input: {
    padding: "10px",
    fontSize: "16px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },

  textarea: {
    padding: "10px",
    fontSize: "16px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    minHeight: "80px",
  },

  button: {
    padding: "10px",
    background: "black",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },

  notes: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "15px",
  },

  note: {
    background: "#f4f4f4",
    padding: "15px",
    borderRadius: "8px",
    border: "1px solid #ddd",
  },
  actions: {
    display: "flex",
    gap: "10px",
    marginTop: "10px"
  },

  editBtn: {
    background: "#f59e0b",
    color: "white",
    border: "none",
    padding: "8px",
    borderRadius: "6px",
    cursor: "pointer"
  },

  deleteBtn: {
    background: "#ef4444",
    color: "white",
    border: "none",
    padding: "8px",
    borderRadius: "6px",
    cursor: "pointer"
  }
};

export default App;