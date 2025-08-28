import React, { useContext, useEffect, useState } from "react";
import { CBadge, CDropdown, CDropdownItem, CDropdownMenu, CDropdownToggle } from "@coreui/react";
import CIcon from "@coreui/icons-react";
import instance from "src/axios/axiosHeader";
import GlobalValue from "src/GlobalValue";
import jwt_decode from "jwt-decode";

const TheHeaderDropdownNotif = () => {
    const [messagelist, setMessagelist] = useState([]);
  const globalValue = useContext(GlobalValue); // Accessing global values
  const itemsCount = 5;

  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);
  const id = decoded.userid;
  var username = decoded.fullname;
  var empCode = decoded.username; 
  

  const [connection, setConnection] = useState(null);

  useEffect(() => {
  }, [messagelist]);
/*
  useEffect(() => {
    PostUserWiseMessage(); 
    // Dynamically add the SignalR CDN script tag to the page
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/@microsoft/signalr@5.0.13/dist/browser/signalr.min.js";
    script.async = true;
    document.head.appendChild(script);

    // Ensure SignalR is loaded globally (after the script is added)
    script.onload = () => {
      if (window.signalR) {
        // Establish the SignalR connection
        const newConnection = new window.signalR.HubConnectionBuilder()  // Use window.signalR here
          .withUrl(`http://192.168.15.5:98/notification?userId=${id}&username=${username}&empCode=${empCode}`, { 
            withCredentials: true,
          })
          .build();

          newConnection.on("sendMessage", function (message) { 
            setMessagelist((prevList) => [message, ...prevList]); 
            console.log('message:',message); // Or handle it any other way you prefer
        });

        newConnection
          .start()
          .then(() => {
            console.log("SignalR Connected");
          })
          .catch((err) => console.error("Error while starting connection: ", err));

        setConnection(newConnection);
      } else {
        console.error("SignalR is not loaded");
      }
    };

    // Cleanup on component unmount
    return () => {
      if (connection) {
        connection.stop();
      }
      document.head.removeChild(script); // Remove the script tag
    };
  }, []);
*/


 useEffect(() => {
  PostUserWiseMessage();

  const checkInternetConnection = async () => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 2000); // 3 seconds timeout

    try {
      await fetch(
        "https://cdn.jsdelivr.net/npm/@microsoft/signalr@5.0.13/dist/browser/signalr.min.js",
        {
          method: "HEAD",
          mode: "no-cors",
          signal: controller.signal,
        }
      );
      clearTimeout(timeoutId);
      return true;
    } catch (e) {
      clearTimeout(timeoutId);
      return false;
    }
  };

  const setupSignalR = async () => {
    const isOnline = await checkInternetConnection();
    if (isOnline) {
      const script = document.createElement("script");
      script.src =
        "https://cdn.jsdelivr.net/npm/@microsoft/signalr@5.0.13/dist/browser/signalr.min.js";
      script.async = true;
      document.head.appendChild(script);

      script.onload = () => {
        if (window.signalR) {
          const newConnection = new window.signalR.HubConnectionBuilder()
            .withUrl(
              `http://192.168.15.5:98/notification?userId=${id}&username=${username}&empCode=${empCode}`,
              {
                withCredentials: true,
              }
            )
            .build();

          newConnection.on("sendMessage", (message) => {
            setMessagelist((prevList) => [message, ...prevList]);
            console.log("message:", message);
          });

          newConnection
            .start()
            .then(() => console.log("SignalR Connected"))
            .catch((err) =>
              console.error("SignalR connection failed", err)
            );

          setConnection(newConnection);
        } else {
          console.error("SignalR not loaded");
        }
      };
    } else {
      console.log("No internet — skipping SignalR CDN");
    }
  };

  setupSignalR();

  return () => {
    if (connection) connection.stop();
  };
}, []);




  const PostUserWiseMessage = async () => {
    const headers = {
      "Content-Type": "application/json",
    };
    
    try {
      const result = await instance.post(`FSM_Transaction/PostUserWiseMessage/${id}`, { headers });
      setMessagelist(result.data); 
    } catch (error) {

    }
  }; 

   // SaveMessageChangeStatus 
   const SaveMessageChangeStatus = async () => {
    const unreadMessages = messagelist.filter(message => message.isRead === false);
    const ids = unreadMessages.map(message => message.messageSentHistoryId).join(',');
    const headers = {
      "Content-Type": "application/json",
    };
    try {
      const result = await instance.post(`FSM_Transaction/SaveMessageChangeStatus/${id}/${ids}`, { headers });

      if (parseInt(result.data.resultID) > 0) {
        setTimeout(() => {
          setMessagelist((prevMessagelist) =>
            prevMessagelist.map((message) => ({
              ...message,
              isRead: 1, 
            }))
          );
      
          console.log("Updated messagelist after 10 seconds");
        }, 10000);  
      }
    } catch (error) {
    }
  }; 

  return (
    <CDropdown
      inNav
      className="c-header-nav-item mx-2"
      
    >
    <CDropdownToggle className="c-header-nav-link" caret={false} onClick={SaveMessageChangeStatus} style={{ fontSize: "18px", color: "yellow" }}>
    {/* <CIcon name="cil-bell"  /> */}
    <i class="fa fa-fw fa-bell"></i>
  {
    (() => {
      try {
        if (Array.isArray(messagelist)) {
          const unreadCount = messagelist.filter(message => message.isRead === false).length;
          if (unreadCount > 0) {
            return (
              <CBadge shape="pill" color="danger">
                {unreadCount}
              </CBadge>
            );
          }
        }
        return null; // Return null if no unread messages
      } catch (error) {
        console.error('Error processing messagelist:', error);
        return (
          <CBadge shape="pill" color="warning">
            Error
          </CBadge>
        );
      }
    })()
  }
</CDropdownToggle>

      <CDropdownMenu
        placement="bottom-end"
        style={{ minWidth: "400px", maxWidth: "400px", fontSize: "14px" , overflow:"auto", maxHeight:"calc(100vh - 110px)"}}
        className="pt-0"
      >
        <CDropdownItem
          header
          tag="div"
          className="text-center"
          // color="light"
          style={{ fontSize: "14px" , color:"black", background:"rgb(235 237 125 / 56%)"}}
        >
          <strong>You have {messagelist.length} notifications</strong>
        </CDropdownItem>
      {Array.isArray(messagelist) && messagelist.length > 0 ? (
        messagelist.map((message, index) => (
          <CDropdownItem
            key={index}
            style={{
              maxWidth: "400px",
              whiteSpace: "normal",
              wordWrap: "break-word",
              textDecoration: "none",
              backgroundColor: message.isRead === false ? "white" : "#fffef6", // Set background color based on isRead
              marginBottom: "2px",
              paddingTop:"5px",
              borderBottom:"1px solid#ccc"
            }}
          >
            <CIcon name="cil-user-follow" className="mr-2 text-success" />
            {message.messageText}
          </CDropdownItem>
        ))
      ) : (
        <div>No messages available</div> // Fallback UI when messagelist is not an array or empty
      )}



      </CDropdownMenu>
    </CDropdown>
  );
};

export default TheHeaderDropdownNotif;
