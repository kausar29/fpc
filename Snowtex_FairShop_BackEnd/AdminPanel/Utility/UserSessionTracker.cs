using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.Caching.Memory;
using System;
using System.Collections.Generic;
using System.IdentityModel.Tokens.Jwt;
using System.Linq;
using System.Threading.Tasks;

namespace AdminPanel.Utility
{
    public interface IUserSessionTracker
    {
        void AddUser(string userId);
        void RemoveUser(string userId);
        int GetLoggedInUsersCount();
    }

    public class UserSessionTracker : IUserSessionTracker
    {
        private readonly IMemoryCache _cache;
        private readonly string cacheKey = "LoggedInUsers";

        public UserSessionTracker(IMemoryCache cache)
        {
            _cache = cache;
        }

        public void AddUser(string userId)
        {
            List<string> loggedInUsers = _cache.Get<List<string>>(cacheKey) ?? new List<string>();

            if (!loggedInUsers.Contains(userId))
            {
                loggedInUsers.Add(userId);
                _cache.Set(cacheKey, loggedInUsers);
            }
        }

        public void RemoveUser(string userId)
        {
            List<string> loggedInUsers = _cache.Get<List<string>>(cacheKey) ?? new List<string>();

            if (loggedInUsers.Contains(userId))
            {
                loggedInUsers.Remove(userId);
                _cache.Set(cacheKey, loggedInUsers);
            }
        }

        public int GetLoggedInUsersCount()
        {
            List<string> loggedInUsers = _cache.Get<List<string>>(cacheKey) ?? new List<string>();
            return loggedInUsers.Count;
        }
    }
    public class UserSessionMiddleware
    {
        private readonly RequestDelegate _next;
        private readonly IUserSessionTracker _sessionTracker;

        public UserSessionMiddleware(RequestDelegate next, IUserSessionTracker sessionTracker)
        {
            _next = next;
            _sessionTracker = sessionTracker;
        }

        public async Task Invoke(HttpContext context)
        {
            var token = context.Request.Headers["Authorization"].ToString().Replace("Bearer ", "");

            if (!string.IsNullOrEmpty(token))
            {
                // Decode the JWT token (you may use a JWT handler here)
                var handler = new JwtSecurityTokenHandler();
                var jwtToken = handler.ReadJwtToken(token);

                var userId = jwtToken.Claims.FirstOrDefault(claim => claim.Type == "userid")?.Value;

                if (!string.IsNullOrEmpty(userId))
                {
                    _sessionTracker.AddUser(userId);
                }
            }

            await _next(context);
        }
    }


}
