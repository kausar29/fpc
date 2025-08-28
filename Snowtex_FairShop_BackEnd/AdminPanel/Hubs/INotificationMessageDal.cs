using RepositoryLayer.DBConnection;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace AdminPanel.Hubs
{
    public interface INotificationMessageDal
    {
        Task<List<MessageVm>> GetPermitUserForBillApproved();
        Task<List<MessageVm>> GetUserWiseMessage(int UserId, long id);
        Task<ResultObject> SaveMessageChangeStatus(NotificationMessage obj);
        Task<ResultObject> SaveNotificationMessage(NotificationMessage obj);
        Task<ResultObject> SaveSentMessageHistory(NotificationMessage obj);
        Task sendMessageToUser(int permitUserId, long messageSentHistoryId, string messageText, string url = "", string icon = "");
    }
}
