import { Component } from "react";

import Input from "./Input";

import "./AppClass.css";

export default class AppClass extends Component {
  constructor(props) {
    super(props);

    this.state = {
      isTrue: false,
      crowd: [],
      person: {
        firstName: "",
        lastName: "",
        dob: "",
      },
    };
  }

  componentDidMount() {
    console.log("componentDidMount fired!");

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

    this.setState({
      crowd: people,
    });
  }

  toggleTrue() {
    this.setState((pv) => ({
      ...pv,
      isTrue: !pv.isTrue,
    }));
  }

  handleSubmit(e) {
    e.preventDefault();

    const isNotComplete = Object.values(this.state.person).some(
      (v) => v === "",
    );

    if (isNotComplete) return;

    const newPerson = {
      id: this.state.crowd.length + 1,
      ...this.state.person,
    };

    const sortedCrowds = [...this.state.crowd, newPerson].sort((a, b) =>
      a.lastName.localeCompare(b.lastName),
    );

    this.setState({
      crowd: sortedCrowds,
    });
    this.setState({
      person: {
        firstName: "",
        lastName: "",
        dob: "",
      },
    });
  }

  render() {
    return (
      <>
        <hr />
        <h1 className="h1-green py-2">{this.props.msg}</h1>
        <hr />
        {this.state.isTrue && (
          <>
            <p className="py-2">The current value of isTrue is true</p>
            <hr />
          </>
        )}
        <p className="py-2">Is {String(this.state.isTrue)}</p>
        <hr />
        {/* If you using toggleTrue = () => { ... }, you don't need to bind `this` */}
        <button
          href="#"
          className="border border-gray-600 rounded-md p-1 hover:bg-gray-600 hover:text-white transition duration-300 my-2"
          onClick={this.toggleTrue.bind(this)}
        >
          Toggle isTrue
        </button>
        <hr />
        <form
          autoComplete="off"
          className="py-2"
          onSubmit={this.handleSubmit.bind(this)}
        >
          <div className="grid not-last:mb-2">
            <label htmlFor="first-name">First Name:</label>
            <input
              type="text"
              id="first-name"
              name="first-name"
              autoComplete="first-name-new"
              className="border border-gray-300 rounded-sm p-1"
              value={this.state.person.firstName}
              onChange={(e) =>
                this.setState({
                  person: { ...this.state.person, firstName: e.target.value },
                })
              }
            />
          </div>
          <Input
            type="text"
            title="Last Name"
            name="last-name"
            autoComplete="last-name-new"
            className="border border-gray-300 rounded-sm p-1"
            value={this.state.person.lastName}
            onChange={(e) =>
              this.setState({
                person: { ...this.state.person, lastName: e.target.value },
              })
            }
          />
          <Input
            type="date"
            title="Date of Birth"
            name="dob"
            autoComplete="dob-new"
            className="border border-gray-300 rounded-sm p-1"
            value={this.state.person.dob}
            onChange={(e) =>
              this.setState({
                person: { ...this.state.person, dob: e.target.value },
              })
            }
          />
          <input
            type="submit"
            value="Submit"
            className="border border-gray-600 rounded-md p-1 hover:bg-gray-600 hover:text-white transition duration-300 cursor-pointer"
          />
        </form>
        <div className="pb-2">
          <p>First Name: {this.state.person.firstName}</p>
          <p>Last Name: {this.state.person.lastName}</p>
          <p>DOB: {this.state.person.dob}</p>
        </div>
        <hr />
        <h3 className="mt-2">People</h3>
        <ul className="border border-gray-300 rounded-sm">
          {this.state.crowd.map((p) => (
            <li key={p.id} className="p-2 not-last:border-b border-gray-300">
              {p.firstName} {p.lastName}
            </li>
          ))}
        </ul>
      </>
    );
  }
}
