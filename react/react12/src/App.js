import React, { Component } from "react";
import "./App.css";

import GuestPage from "./GuestPage";
import UserPage from "./UserPage";

class App extends Component {
  constructor(props) {
    super(props);

    this.state = {
      isLoggedIn: false,
    };
  }

  login = () => {
    this.setState({
      isLoggedIn: true,
    });
  };

  logout = () => {
    this.setState({
      isLoggedIn: false,
    });
  };

  render() {
    return (
      <div>
        <h1 style={{ textAlign: "center" }}>
          Ticket Booking App
        </h1>

        {this.state.isLoggedIn ? (
          <UserPage onLogout={this.logout} />
        ) : (
          <GuestPage onLogin={this.login} />
        )}
      </div>
    );
  }
}

export default App;