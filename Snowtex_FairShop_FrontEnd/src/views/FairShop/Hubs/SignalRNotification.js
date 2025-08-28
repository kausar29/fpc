/*import React, { useState, useEffect } from "react";
import { HubConnectionBuilder, LogLevel } from "@microsoft/signalr";
import jwt_decode from "jwt-decode";*/

const SignalRNotification = () => {
  /*const [connection, setConnection] = useState(null);
  const [publicMessages, setPublicMessages] = useState([]);
  const [privateMessages, setPrivateMessages] = useState([]);
  const [userId, setUserId] = useState("29266"); // Replace with your actual userId logic
  const [connectedUsers, setConnectedUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);

  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);
  const id = decoded.userid;
  //console.log(decoded);
  var username = decoded.fullname;
  var photo = "";
  if (decoded.photo) {
    var baseURL = "http://192.168.15.5:98/";
    photo = baseURL + decoded.photo;
  } else {
    photo = "http://192.168.15.5:100/avatars/No-Image.png";
  }


//   {
//     "username": "09010030570",
//     "fullname": "Md Afzal Hossain",
//     "userid": "29266",
//     "adloginid": "12d11c7a-b38a-4f86-9dde-fa72ffec8e31",
//     "typeno": "0",
//     "exp": 1727704704,
//     "iss": "https://localhost:44314",
//     "aud": "http://localhost:3000"
// }

  useEffect(() => {

    console.log('decoded', decoded); 

    setUserId(decoded.userid); 

    // Initialize SignalR connection
    const baseUrl =  (process.env.REACT_APP_BACKEND_API) .replace('/api/', '');
    console.log(baseUrl);
    const newConnection = new HubConnectionBuilder()
      .withUrl(`${baseUrl}/notification?userId=${decoded.userid}&username=${decoded.fullname}&empCode=${decoded.username}&webuser=FPC`) // Update to backend URL and port 
      .withAutomaticReconnect()
      .configureLogging(LogLevel.Information)
      .build();

    setConnection(newConnection);
  }, [userId]);

  useEffect(() => {
    if (connection) {
      // Start the connection
      connection
        .start()
        .then(() => {
          console.log("Connected to SignalR Hub");

          // Listen for public messages
          connection.on("publicMessage", (message) => {
            setPublicMessages((prevMessages) => [...prevMessages, message]);
          });

          // Listen for private messages
          connection.on("sendSingleMessage", (message) => {
            setPrivateMessages((prevMessages) => [...prevMessages, message]);
          });
        })
        .catch((error) => console.error("Connection failed: ", error));

        // Listen for new user connections
        connection.on("addNewUser", (user) => {
          setConnectedUsers((prev) => [...prev, user]);
        });

        // Listen for user disconnections
        connection.on("removeDisconnectedUser", (user) => {
          setConnectedUsers((prev) => prev.filter(u => u.UserId !== user.UserId));
        });

        // Receive the list of connected users
        connection.on("connectedUsersList", (users) => {
          setConnectedUsers(users.filter(u => u.UserId !== userId)); // Exclude self
        });




      // Clean up the connection when the component unmounts
      return () => {
        connection.stop().catch((err) => console.error("Error stopping connection: ", err));
      };
    }
  }, [connection]);

  const sendPublicMessage = async () => {
    if (connection) {
      const message = {
        message: "Hello, this is a broadcast message!",
        message_Type: "broadcast",
        url: "http://example.com",
        from_user: userId,
        to_user: "all",
      };

      try {
        await connection.invoke("SendAllUserNotification", message);
      } catch (error) {
        console.error("Error sending public message: ", error);
      }
    }
  };

  const sendPrivateMessage = async (toUserId) => {
    if (connection) {
      const message = {
        message: "Hello, this is a private message!",
        message_Type: "private",
        url: "http://example.com",
        from_user: userId,
        to_user: toUserId,
      }; 

      try {
        await connection.invoke("SendSingleMessage", toUserId, message);
      } catch (error) {
        console.error("Error sending private message: ", error);
      }
    }

   
  };
  const handleUserSelect = (user) => {
    setSelectedUser(user);
  };
  return (
    <div>
      <h2>SignalR Notification System</h2>
      <ul className="list-group">
            {connectedUsers.map((user) => (
              <li>
                  <strong>{user.UserName}</strong>
                  <br />
                  <small>{user.EmpCode}</small>
              </li>
            ))}
          </ul>
      <button onClick={sendPublicMessage}>Send Public Message</button>
      <button onClick={() => sendPrivateMessage("67890")}>
        Send Private Message to User 67890
      </button>

      <h3>Public Messages</h3>
      <ul>
        {publicMessages.map((msg, index) => (
          <li key={index}>
            <strong>{msg.from_user}:</strong> {msg.message}
          </li>
        ))}
      </ul>

      <h3>Private Messages</h3>
      <ul>
        {privateMessages.map((msg, index) => (
          <li key={index}>
            <strong>
              {msg.from_user} to {msg.to_user}:
            </strong>{" "}
            {msg.message}
          </li>
        ))}
      </ul>
    </div>
  );*/
};

export default SignalRNotification;
