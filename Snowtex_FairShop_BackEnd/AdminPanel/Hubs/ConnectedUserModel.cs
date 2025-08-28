using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace AdminPanel.Hubs
{
    public class ConnectedUserModel
    {
        public string? UserId { get; set; }
        public string? HubConnectionId { get; set; }
        public string? UserName { get; set; }
        public string? EmpCode { get; set; } 
        public DateTime? ConnectedTime { get; set; }
        public string? WebUser { get; set; }  // FPC, ERP , PayRoll 
    }
    public class ConnectedUserViewModel
    {
        public string? Id { get; set; }
        public string? UserId { get; set; }
        public string? HubConnectionId { get; set; } 
        public string? ConnectionTime { get; set; }

    }

    public class HubMessageModel
    {
        public  string message { get; set; }
        public string message_Type { get; set; }
        public string url { get; set; }
        public string from_user { get; set; }
        public string to_user { get; set; }
    }

    public class MessageVm 
    {
        public long MessageId { get; set; }
        public long MessageSentHistoryId { get; set; }
        public string MessageText { get; set; }
        public string Icon { get; set; } 
        public string Url { get; set; }
        public int CreatedBy { get; set; }
        public string CreatedOn { get; set; }
        public string CreatorName { get; set; }
        public bool IsRead { get; set; }
        public string ReadTime { get; set; }  
        public int PermitUserId { get; set; }   
    }

    public class NotificationMessage
    {
        public long Id { get; set; }
        public int UserId { get; set; }
        public int ReceiverUserId { get; set; } = 0; 
        public string MessageText { get; set; } = string.Empty; 
        public string Icon { get; set; } = string.Empty; 
        public string Url { get; set; } = string.Empty;
        public string @MessageIds { get; set; } = string.Empty; 
        public DateTime CreatedOn { get; set; } = DateTime.UtcNow;  
    }


}
