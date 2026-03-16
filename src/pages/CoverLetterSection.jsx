import { useState , useEffect } from "react"

const CoverLetterSection = () => { 
    const [company,setCompany]= useState("");
    const [text,setText]= useState("");
    const [letters,setLetters]= useState([]);

 useEffect(() => {
    const savedLetters = JSON.parse(localStorage.getItem("letters")) || [];
    setLetters(savedLetters);
  }, []);

  useEffect(() => {
    localStorage.setItem("letters", JSON.stringify(letters));
  }, [letters]);

  const saveLetter = () => {
    if (!company || !text) {
      alert("Fill all fields");
      return;
    }

    if (letters.length >= 5) {
      alert("You can only store 5 cover letters");
      return;
    }
    
    const newLetter = {
      id: Date.now(),
      company,
      text
    };

    setLetters([...letters, newLetter]);
    setCompany("");
    setText("");
  };

  const deleteLetter = (id) => {
    setLetters(letters.filter((l) => l.id !== id));
};
    return (
      <>
        <div className="cover-section">
            <h2>Cover letter</h2>
            <input 
              type="text"
              placeholder="company name"
              value={company}
              onChange={(e)=> setCompany(e.target.value)}
            />
            
             <textarea
              placeholder= "Write cover letter..."
              value={text}
              onChange={(e) => setText(e.target.value)}
             />

      <button onClick={saveLetter}>Save</button>

      <h3>Saved ({letters.length}/5)</h3>

      {letters.map((letter) => (
        <div key={letter.id}>
          <h4>{letter.company}</h4>
          <p>{letter.text}</p>
          <button onClick={() => deleteLetter(letter.id)}>Delete</button>
        </div>
      ))}
    </div>
    </>
    )
};

export default CoverLetterSection;
