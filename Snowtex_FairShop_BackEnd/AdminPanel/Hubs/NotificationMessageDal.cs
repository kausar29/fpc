using DocumentFormat.OpenXml.Office2010.Excel;
using Microsoft.AspNetCore.SignalR;
using Microsoft.EntityFrameworkCore;
using RepositoryLayer.DBConnection;
using System;
using System.Collections.Generic;
using System.Data;
using System.Data.SqlClient;
using System.Drawing;
using System.Linq;
using System.Threading.Tasks;

namespace AdminPanel.Hubs
{
    public class NotificationMessageDal: INotificationMessageDal
    {
        private readonly IDataManager _dataManager;
        private readonly IHubContext<NotificationHubs> _hubContext;
        public NotificationMessageDal(IDataManager dataManager, IHubContext<NotificationHubs> hubContext) 
        {
            _dataManager = dataManager;
            _hubContext = hubContext;
        } 
        private string SetSp = "FSM_TRN_NotificationMessage_Insert";
        private string GetSp = "FSM_TRN_NotificationMessage_Select"; 

        #region GetData Date: 25/01/2025  
        private int LoadUserWiseMessage = 1,
            LoadPermitUserForBillApproved = 2;
        private async Task<List<MessageVm>> GetData(int? LoadOption, int UserId = 0,long Id = 0) 
        {
            List<SqlParameter> parameterList = new List<SqlParameter>();
            parameterList.Add(new SqlParameter("@LoadOption", LoadOption));
            parameterList.Add(new SqlParameter("@Id", Id));
            parameterList.Add(new SqlParameter("@UserId", UserId)); 

            SqlParameter[] parameters = parameterList.ToArray();
            var list = await _dataManager.ReturnListBySP<MessageVm>(_dataManager.GetFairCon(), GetSp, parameters); 
            return new(list);
        }
        public async Task<List<MessageVm>> GetUserWiseMessage(int UserId,long id)   
        {
            var result = await GetData(LoadUserWiseMessage, UserId, id);  
            return (result);
        }
        public async Task<List<MessageVm>> GetPermitUserForBillApproved()
        {
            var result = await GetData(LoadPermitUserForBillApproved);   
            return (result);
        }
        #endregion Load Data  

        #region  Date: 25/01/2025  
        int SaveMessage = 1,
            SaveSentHistory = 2,
            SaveChangeStatus = 3; 
        private async Task<ResultObject> SetData(int? SaveOption, NotificationMessage obj)
        {

              

            ResultObject objResult = new ResultObject();
            List<SqlParameter> parameterList = new List<SqlParameter>();
            parameterList.Add(new SqlParameter("@SaveOption", SaveOption));
            parameterList.Add(new SqlParameter("@Id", obj.Id)); 
            parameterList.Add(new SqlParameter("@UserId", obj.UserId));
            parameterList.Add(new SqlParameter("@ReceiverUserId", obj.ReceiverUserId));
            parameterList.Add(new SqlParameter("@MessageText", obj.MessageText));
            parameterList.Add(new SqlParameter("@Icon", obj.Icon));
            parameterList.Add(new SqlParameter("@Url", obj.Url)); 
            parameterList.Add(new SqlParameter("@MessageIds", obj.@MessageIds)); 

            parameterList.Add(new SqlParameter("@IdentityValue", SqlDbType.BigInt, 20, ParameterDirection.Output, false, 0, 0, "", DataRowVersion.Default, null));
            parameterList.Add(new SqlParameter("@ErrNo", SqlDbType.Int, 20, ParameterDirection.Output, false, 0, 0, "", DataRowVersion.Default, null));
            SqlParameter[] parameters = parameterList.ToArray();
            objResult = await _dataManager.SaveDataBySP(_dataManager.GetFairCon(), SetSp, parameters);
            return (objResult);
        }
        public async Task<ResultObject> SaveNotificationMessage(NotificationMessage obj) 
        {
            var result = await SetData(SaveMessage, obj);
            return result;
        }
        public async Task<ResultObject> SaveSentMessageHistory(NotificationMessage obj) 
        {
            var result = await SetData(SaveSentHistory, obj);  
            return result;
        }
        public async Task<ResultObject> SaveMessageChangeStatus(NotificationMessage obj)
        {
            var result = await SetData(SaveChangeStatus, obj); 
            return result;
        }

        public async Task sendMessageToUser(int permitUserId, long messageSentHistoryId, string messageText, string url = "", string icon = "")
        {
           
            var connectionIds = NotificationHubs.connectedUsers
                .Where(user => user.UserId == permitUserId.ToString())
                .Select(user => user.HubConnectionId)
                .ToList();

            if (connectionIds.Any())
            {
                try
                {
                    // Loop through each connectionId and send the message
                    foreach (var connectionId in connectionIds)
                    {
                     await _hubContext.Clients.Client(connectionId).SendAsync("sendMessage", new MessageVm
                        {
                            MessageText = messageText,
                            Url = url,
                            MessageSentHistoryId = messageSentHistoryId,
                            IsRead = false,
                            Icon = icon
                        });
                    }
                }
                catch (Exception ex)
                {
                   
                    throw new Exception("Error while sending message", ex);
                }
            }
            else
            {
               
            }
        }


        #endregion 
    }
}
