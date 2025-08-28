using RepositoryLayer.DBConnection;
using System;
using System.Collections.Generic;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Threading.Tasks;

namespace AdminPanel.Hubs
{
    public class ConnectedUserDAL : IConnectedUserDAL
    {
        private readonly IDataManager _dataManager;
        public ConnectedUserDAL(IDataManager dataManager)
        {
            _dataManager = dataManager;
        }
        private string SetSp = "spSet_FSM_LOGIN_ConnectedUser";
        private string GetSp = "spGet_FSM_LOGIN_ConnectedUser";

        #region GetData Date: 30/09/2024  
        private int HubConnectionIdByUserName = 1;
        private async Task<List<ConnectedUserViewModel>> GetData(int? LoadOption, string? UserId) 
        {

            List<SqlParameter> parameterList = new List<SqlParameter>();
            parameterList.Add(new SqlParameter("@LoadOption", LoadOption));
            parameterList.Add(new SqlParameter("@UserId", UserId));
        
            SqlParameter[] parameters = parameterList.ToArray();
            var list = await _dataManager.ReturnListBySPAllString<ConnectedUserViewModel>(_dataManager.GetFairCon(), GetSp, parameters); 
            return new(list);
        }
        public async Task<List<ConnectedUserViewModel>> GetConnectedUserByUserName(string? UserId)
        {
            var result = await GetData(HubConnectionIdByUserName, UserId);
            return (result);
        }
        #endregion Load Data 


        #region  Date:30/09/2024  
        int SaveConnection = 1,
            DeleteConnection = 2;
        private async Task<ResultObject> SetData(int? SaveOption, ConnectedUserModel obj)
        {

            ResultObject objResult = new ResultObject();
            List<SqlParameter> parameterList = new List<SqlParameter>();
            parameterList.Add(new SqlParameter("@SaveOption", SaveOption));
            parameterList.Add(new SqlParameter("@UserId", obj.UserId));  
            parameterList.Add(new SqlParameter("@HubConnectionId", obj.HubConnectionId));
            parameterList.Add(new SqlParameter("@IdentityValue", SqlDbType.BigInt, 20, ParameterDirection.Output, false, 0, 0, "", DataRowVersion.Default, null));
            parameterList.Add(new SqlParameter("@ErrNo", SqlDbType.Int, 20, ParameterDirection.Output, false, 0, 0, "", DataRowVersion.Default, null));
            SqlParameter[] parameters = parameterList.ToArray();
            objResult = await _dataManager.SaveDataBySP(_dataManager.GetFairCon(), SetSp, parameters);
            return (objResult);
        }
        public async Task<ResultObject> SaveHubConnection(ConnectedUserModel obj)
        {
            var result = await SetData(SaveConnection, obj);
            return result;
        }
        public async Task<ResultObject> DeleteHubConnection(ConnectedUserModel obj)
        {
            var result = await SetData(DeleteConnection, obj);
            return result;
        }
        #endregion 




    }
} 
