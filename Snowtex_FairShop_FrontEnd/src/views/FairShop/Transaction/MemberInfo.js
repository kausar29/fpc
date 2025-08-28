// MemberInfo.js
import React from 'react';

const MemberInfo = ({ member }) => {
  if (!member) return null;

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        border: '1px solid #ccc',
        padding: 5,
        borderRadius: 5,
        marginBottom:8,
        background:"white"
       
      }}
    >
      <img
        src={`data:image/jpeg;base64,${member.memberimage}`}
        alt={member.membername}
        style={{
          width: 70,
          height: 70,
          borderRadius: '5%',
          // objectFit: 'cover',
          marginRight: 20,
        }}
      />
      <div>
        <h4 style={{ margin: 0 }}>{member.membername} ( {member.employeeid} ) </h4>
        <p style={{ margin: '2px 0' }}><strong>Address:</strong> {member.address}</p>
        <p style={{ margin: '2px 0' }}><strong>Mobile:</strong> {member.mobilenumber}</p>
        <p style={{ margin: '2px 0' }}><strong>Available Balance:</strong > <span style={{padding:"2px 10px",
                           background:"rgb(60, 141, 188)", 
                            color:"white", 
                            borderRadius:"10px",
                            textShadow:"0px 0px 2px blue",
                            fontWeight:"500",
                             border:"1px solid white",
                            fontSize:"15px"
                            }}> {parseFloat(member.balance).toFixed(2)} TK
                            </span></p>
      </div>
    </div>
  );
  
};

export default MemberInfo;
