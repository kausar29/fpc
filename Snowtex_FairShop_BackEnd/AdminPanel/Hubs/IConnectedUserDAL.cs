using RepositoryLayer.DBConnection;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace AdminPanel.Hubs
{
    public interface IConnectedUserDAL
    {

        Task<ResultObject> DeleteHubConnection(ConnectedUserModel obj);
        Task<List<ConnectedUserViewModel>> GetConnectedUserByUserName(string? UserName);
        Task<ResultObject> SaveHubConnection(ConnectedUserModel obj);

    }
}
