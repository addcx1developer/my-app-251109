import { Fragment, useEffect, useState } from "react";

import Input from "./Input";

import "./App.css";

function App(props) {
  const [isTrue, setIsTrue] = useState(true);
  const [crowd, setCrowd] = useState([]);
  const [person, setPerson] = useState({
    firstName: "",
    lastName: "",
    dob: "",
  });

  const toggleTrue = () => {
    setIsTrue((pv) => !pv);
  };

  useEffect(() => {
    console.log("useEffect fired!");

    let people = [
      {
        id: 1,
        firstName: "Alexis",
        lastName: "Dela Cruz",
        dob: "1998-08-30",
      },
      {
        id: 2,
        firstName: "Rain",
        lastName: "Santos",
        dob: "1998-12-30",
      },
    ];

    setCrowd(people);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    const isNotComplete = Object.values(person).some((v) => v === "");

    if (isNotComplete) return;

    const newPerson = {
      id: crowd.length + 1,
      ...person,
    };

    const sortedCrowds = [...crowd, newPerson].sort((a, b) =>
      a.lastName.localeCompare(b.lastName),
    );

    setCrowd(sortedCrowds);
    setPerson({
      firstName: "",
      lastName: "",
      dob: "",
    });
  };

  return (
    <Fragment>
      <hr />
      <h1 className="h1-green py-2">{props.msg}</h1>
      <hr />
      {isTrue && (
        <Fragment>
          <p className="py-2">The current value of isTrue is true</p>
          <hr />
        </Fragment>
      )}
      <p className="py-2">Is {String(isTrue)}</p>
      <hr />
      <button
        href="#"
        className="border border-gray-600 rounded-md p-1 hover:bg-gray-600 hover:text-white transition duration-300 cursor-pointer my-2"
        onClick={toggleTrue}
      >
        Toggle isTrue
      </button>
      <hr />
      <form autoComplete="off" className="py-2" onSubmit={handleSubmit}>
        <div className="grid not-last:mb-2">
          <label htmlFor="first-name">First Name:</label>
          <input
            type="text"
            id="first-name"
            name="first-name"
            autoComplete="first-name-new"
            className="border border-gray-300 rounded-sm p-1"
            value={person.firstName}
            onChange={(e) =>
              setPerson((p) => ({ ...p, firstName: e.target.value }))
            }
          />
        </div>
        <Input
          type="text"
          title="Last Name"
          name="last-name"
          autoComplete="last-name-new"
          className="border border-gray-300 rounded-sm p-1"
          value={person.lastName}
          onChange={(e) =>
            setPerson((p) => ({ ...p, lastName: e.target.value }))
          }
        />
        <Input
          type="date"
          title="Date of Birth"
          name="dob"
          autoComplete="dob-new"
          className="border border-gray-300 rounded-sm p-1"
          value={person.dob}
          onChange={(e) => setPerson((p) => ({ ...p, dob: e.target.value }))}
        />
        <input
          type="submit"
          value="Submit"
          className="border border-gray-600 rounded-md p-1 hover:bg-gray-600 hover:text-white transition duration-300 cursor-pointer"
        />
      </form>
      <div className="pb-2">
        <p>First Name: {person.firstName}</p>
        <p>Last Name: {person.lastName}</p>
        <p>DOB: {person.dob}</p>
      </div>
      <hr />
      <h3 className="mt-2">People</h3>
      <ul className="border border-gray-300 rounded-sm">
        {crowd.map((p) => (
          <li key={p.id} className="p-2 not-last:border-b border-gray-300">
            {p.firstName} {p.lastName}
          </li>
        ))}
      </ul>
    </Fragment>
  );
}

export default App;
