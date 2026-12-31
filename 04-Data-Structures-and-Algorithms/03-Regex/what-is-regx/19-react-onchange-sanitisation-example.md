# React onChange Sanitisation Example

const handleChange = (e) => {

  const value = e.target.value

    .replace(/[^a-zA-Z0-9 ]/g, "");

  setName(value);

};

<input

  value={name}

  onChange={handleChange}

/>

---

