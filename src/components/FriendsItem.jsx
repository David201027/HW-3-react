import React from "react";

const FriendListItem = ({ avatar, name, isOnline }) => {
  return (
    <li className="item">
      <span
        className="status"
        style={{
          backgroundColor: isOnline ? "green" : "red",
          display: "inline-block",
          width: 10,
          height: 10,
          borderRadius: "50%",
          marginRight: 10,
        }}
      ></span>

      <img className="avatar" src={avatar} alt="User avatar" width="48" />
      <p className="name">{name}</p>
    </li>
  );
};

export default FriendListItem;