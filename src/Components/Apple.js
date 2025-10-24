import React from "react";

class Apple extends React.Component {
  render() {
    const { type, color } = this.props.appleInfo;
    return (
      <h2>
        I am a {color} {type} Apple
      </h2>
    );
  }
}

export default Apple;
