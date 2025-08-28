using Microsoft.AspNetCore.SignalR;
using System;
using System.Collections.Concurrent;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace AdminPanel.Hubs
{
    public class NotificationHubs : Hub
    {
        private readonly IConnectedUserDAL _connectedUserDAL;

        // Thread-safe collection to store connected users
        public static ConcurrentBag<ConnectedUserModel> connectedUsers = new ConcurrentBag<ConnectedUserModel>();

        public NotificationHubs(IConnectedUserDAL connectedUserDAL)
        {
            _connectedUserDAL = connectedUserDAL;
        }

        public async Task SendAllUserNotification(HubMessageModel message)
        {
            await Clients.All.SendAsync("publicMessage", message);
        }

        public async Task SendSingleMessage(string toUserId, HubMessageModel message)
        {
            var userConnection = connectedUsers.FirstOrDefault(u => u.UserId == toUserId);
            if (userConnection != null)
            {
                await Clients.Client(userConnection.HubConnectionId).SendAsync("sendSingleMessage", message);
            }
        }

        public override async Task OnConnectedAsync()
        {
            var ConnectionId = Context.ConnectionId;
            try
            {
               
                var userId = Context.GetHttpContext().Request.Query["userId"].ToString();
                var username = Context.GetHttpContext().Request.Query["username"].ToString();
                var empCode = Context.GetHttpContext().Request.Query["empCode"].ToString();
                //var webuser = Context.GetHttpContext().Request.Query["webuser"].ToString();

                // Create a new connected user model
                ConnectedUserModel model = new ConnectedUserModel()
                {
                    HubConnectionId = ConnectionId,
                    UserId = userId,
                    UserName = username,
                    EmpCode = empCode,
                    ConnectedTime = DateTime.Now,
                    //WebUser = webuser 
                };

                connectedUsers.Add(model);
                var result = await _connectedUserDAL.SaveHubConnection(model);

                // Notify all clients about the new connected user
                //await Clients.All.SendAsync("addNewUser", model);
                // Send the full list of connected users to the newly connected client
                //await Clients.Client(ConnectionId).SendAsync("connectedUsersList", connectedUsers.ToList());

            }
            catch (Exception ex)
            {
                // Handle the error, log it, or take necessary actions
                // Log.Error(ex.Message); // Example logging
            }

            await base.OnConnectedAsync();
        }

        public override async Task OnDisconnectedAsync(Exception exception)
        {
            var ConnectionId = Context.ConnectionId; 
            try
            {
               
                var userToRemove = connectedUsers.FirstOrDefault(u => u.HubConnectionId == ConnectionId);

                if (userToRemove != null)
                {
                    // Remove the user from the in-memory list
                    connectedUsers = new ConcurrentBag<ConnectedUserModel>(connectedUsers.Except(new[] { userToRemove }));

                    var result = await _connectedUserDAL.DeleteHubConnection(userToRemove);

                    // Notify all clients about the disconnected user
                    //await Clients.All.SendAsync("removeDisconnectedUser", userToRemove);

                }
            }
            catch (Exception ex)
            {
                // Handle the error, log it, or take necessary actions
                // Log.Error(ex.Message); // Example logging
            }

            await base.OnDisconnectedAsync(exception);
        }


   

    }
}
