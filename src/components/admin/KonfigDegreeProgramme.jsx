import { useState, useEffect } from "react";
import { Button, Table, Form } from "react-bootstrap";
import { createDegrees, getDegrees, deleteDegree } from "../../services/degree";

const KonfigDegreeProgramme = () => {
const [rows, setRows] = useState([]);       // Candidate programs
const [intRows, setIntRows] = useState([]); // International programs

useEffect(() => {
    const fetchNames = async () => {
    try {
      const data = await getDegrees();
      setRows(data.filter((d) => !d.intScience));  
      setIntRows(data.filter((d) => d.intScience));  
    } catch (error) {
      console.error("Error fetching names:", error);
    }
  };
  fetchNames();
}, []);

const addRow = (setState, state) => {
  setState([...state, { id: "front" + Date.now(), science: "" }]);
};

const removeRow = async (row, isInt) => {
  console.log("id: ", row.id)
  if (row.id.startsWith("front")) {
    if (isInt) {
      setIntRows(intRows.filter(r => r.id !== row.id));
    } else {
      setRows(rows.filter(r => r.id !== row.id));
    }
    return;
  }
    try {
    await deleteDegree(row.id);
    if (isInt) {
      setIntRows(intRows.filter(r => r.id !== row.id));
    } else {
      setRows(rows.filter(r => r.id !== row.id));
    }
  } catch (err) {
    alert("Error deleting row");
  }
  
};

const updateRow = (id, value, setState, state) => {
  setState(
    state.map((row) => (row.id === id ? { ...row, science: value } : row))
  );
};

const saveRows = async () => {
  const payload = {
    sciences: [
      ...rows.map((r) => ({ science: r.science, intScience: false })),
      ...intRows.map((r) => ({ science: r.science, intScience: true })),
    ],
  };

  try {
    const response = await createDegrees(payload);

    if (response.status !== 201) {
      throw new Error(`Failed to save (status: ${response.status})`);
    }

    const data = await getDegrees();
    setRows(data.filter((d) => !d.intScience));
    setIntRows(data.filter((d) => d.intScience));

    alert("Saved successfully!");
  } catch (err) {
    console.error("Save error:", err);
    alert("Error: " + err.message);
  }
};

const renderTable = (state, setState, title, isInt) => (
<div className="mb-4">
    <h3>{title}</h3>
    <Table bordered hover>
    <thead>
        <tr>
        <th>#</th>
        <th>Tutkinto-ohjelma</th>
        <th>Poista</th>
        </tr>
    </thead>
    <tbody>
        {state.map((row, index) => (
        <tr key={row.id}>
            <td>{index + 1}</td>
            <td>
            <Form.Control
                type="text"
                value={row.science}
                onChange={(e) => updateRow(row.id, e.target.value, setState, state)}
                placeholder="Enter name"
            />
            </td>
            <td>
            <Button
            variant="danger"
            size="sm"
            onClick={() => removeRow(row, isInt)}
            >
            Poista
            </Button>
            </td>
        </tr>
        ))}
    </tbody>
    </Table>

    <div className="d-flex gap-2">
    <Button variant="primary" onClick={() => addRow(setState, state)}>
        Lisää rivi
    </Button>
    </div>
</div>
);

return (
<div className="p-3">
    {renderTable(rows, setRows, "Kotimaiset ohjelmat", false)}
    {renderTable(intRows, setIntRows, "Kansainväliset ohjelmat", true)}
    <Button variant="success" onClick={saveRows}>
    Tallenna 
    </Button>
</div>
);
};

export default KonfigDegreeProgramme;