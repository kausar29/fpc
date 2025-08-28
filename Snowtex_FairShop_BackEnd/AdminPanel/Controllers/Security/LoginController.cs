using BusinessDataModel.Entities;
using BusinessDataModel.Entities.Setup;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Cors;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.Tokens;
using Newtonsoft.Json;
using RepositoryLayer.IRepository;
using System;
using System.Collections.Generic;
using System.IdentityModel.Tokens.Jwt;
using System.IO;
using System.Linq;
using System.Net.Http.Headers;
using System.Runtime.InteropServices;
using System.Security.Claims;
using System.Text;
using System.Threading.Tasks;
using Wangkanai.Detection.Services;

namespace AdminPanel.Controllers.Security
{
    [EnableCors("AllowSpecificOrigin")]
    // [AllowAnonymous]
    [Route("api/Login")]
    [ApiController]
    public class LoginController : Controller
    {
        private IConfiguration _config;
        private readonly Isec_userinfosRepository _sec_userinfos;
        private readonly IHttpContextAccessor _httpContextAccessor;
        private readonly IDetectionService _detectionService;
        public LoginController(IConfiguration config, Isec_userinfosRepository sec_userinfos, IHttpContextAccessor httpContextAccessor, IDetectionService detectionService)
        {
            _config = config;
            _sec_userinfos = sec_userinfos;
            _httpContextAccessor = httpContextAccessor;
            _detectionService = detectionService;
        }

        [Route("DoLogin")]
        [HttpPost]
        public IActionResult DoLogin([FromBody] sec_userinfosEntity sec_userinfos)
        {
            IActionResult response = Unauthorized();
            sec_userinfos.macaddress = GetMacAddress();
            sec_userinfos.osname = GetOSName();
            sec_userinfos.ipaddress = _httpContextAccessor.HttpContext.Connection.RemoteIpAddress.ToString();
            sec_userinfos.devicename = GetDeviceInfo();
            var user = _sec_userinfos.ChechUser(sec_userinfos).ToList();
           
            
            if (user[0].dmltypename =="Success")
            {
                var tokenString = GenerateJSONWebToken(user);
                HttpContext.Session.SetString("JWToken", tokenString);

                response = Ok(new { token = tokenString, message ="success" });
            }
            else
            {
                response = Ok(new { status = user[0].dmltypename, message="failed" });
            }

            return response;
        }
        
        [Route("AppDoLogin")]
        [HttpPost]
        public IActionResult AppDoLogin([FromBody] sec_userinfosEntity sec_userinfos)
        {
            IActionResult response = Unauthorized();
            sec_userinfos.macaddress = GetMacAddress();
            sec_userinfos.osname = GetOSName();
            sec_userinfos.ipaddress = _httpContextAccessor.HttpContext.Connection.RemoteIpAddress.ToString();
            sec_userinfos.devicename = GetDeviceInfo();
            var user = _sec_userinfos.AppChechUser(sec_userinfos).ToList();


            if (user[0].dmltypename == "Success")
            {
                var tokenString = GenerateJSONWebToken(user);
                HttpContext.Session.SetString("JWToken", tokenString);

                response = Ok(new { token = tokenString });
            }
            else
            {
                response = Ok(new { status = user[0].dmltypename });
            }

            return response;
        }
        

        #region GenerateToken
        private string GenerateJSONWebToken(List<sec_userinfosEntity> userInfo)
        {
            var securityKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_config["Jwt:Key"]));
            var credentials = new SigningCredentials(securityKey, SecurityAlgorithms.HmacSha256);
            
            var fullPath = "";
            if (userInfo[0].photo==null) {
                fullPath = "";
            }
            else
            {
                fullPath = userInfo[0].photo;
            }
            
            var claims = new[] {
                new Claim("username",userInfo[0].username),
                new Claim("fullname", userInfo[0].fullname),
                new Claim("userid", Convert.ToString(userInfo[0].id)),
                new Claim("adloginid",Convert.ToString(userInfo[0].adloginid)),
                new Claim("userType",Convert.ToString(userInfo[0].usertypeid)),
                new Claim("typeno","0")
            };

            var token = new JwtSecurityToken(
                _config["Jwt:Issuer"],
                _config["Jwt:Audience"],
                claims,
                expires: DateTime.Now.AddHours(6).ToLocalTime(),
                signingCredentials: credentials
                );
            return new JwtSecurityTokenHandler().WriteToken(token);
        }
        #endregion
        private string GetMacAddress()
        {
            string ipAddress = _httpContextAccessor.HttpContext.Connection.RemoteIpAddress.ToString();
            string macAddress = "";
            System.Diagnostics.Process pProcess = new System.Diagnostics.Process();
            pProcess.StartInfo.FileName = "arp";
            pProcess.StartInfo.Arguments = "-a " + ipAddress;
            pProcess.StartInfo.UseShellExecute = false;
            pProcess.StartInfo.RedirectStandardOutput = true;
            pProcess.StartInfo.CreateNoWindow = true;
            pProcess.Start();
            string strOutput = pProcess.StandardOutput.ReadToEnd();
            string[] substrings = strOutput.Split('-');
            if (substrings.Length >= 8)
            {
                macAddress = substrings[3].Substring(Math.Max(0, substrings[3].Length - 2)) + substrings[4] + substrings[5] + substrings[6] + substrings[7] + substrings[8].Substring(0, 2);
            }
            return macAddress;
        }
        private string GetOSName()
        {
            string osname = _detectionService.Platform.Name.ToString();

            return osname;
        }
        private string GetDeviceInfo()
        {
            string deviceName = _detectionService.Device.Type.ToString();

            return deviceName;
        }
        #region Comment
        //[Route("Upload")]
        //[HttpPost]
        //[Authorize]
        //public async Task<dynamic> Upload(IFormCollection form)
        //{
        //    try
        //    {
        //        foreach (var file in form.Files)
        //        {
        //            string path = Path.Combine(@"uploadFiles");
        //            using (var fs = new FileStream(Path.Combine(path, file.FileName), FileMode.Create))
        //            {
        //                await file.CopyToAsync(fs);
        //            }

        //        }

        //        return new { Success = true };
        //    }
        //    catch (Exception ex)
        //    {
        //        return new { Success = false, ex.Message };
        //    }
        //}
        //[Route("Upload")]
        //[HttpPost, DisableRequestSizeLimit]
        //public async Task<IActionResult> Upload()
        //{
        //    try
        //    {
        //        var formCollection = await Request.ReadFormAsync();
        //        var file = formCollection.Files.First(); 
        //        var folderName = Path.Combine("UserPhoto", "Images");
        //        var pathToSave = Path.Combine(Directory.GetCurrentDirectory(), folderName);
        //        if (file.Length > 0)
        //        {
        //            var fileName = ContentDispositionHeaderValue.Parse(file.ContentDisposition).FileName.Trim('"');
        //            var fullPath = Path.Combine(pathToSave, fileName);
        //            var dbPath = Path.Combine(folderName, fileName);
        //            using (var stream = new FileStream(fullPath, FileMode.Create))
        //            {
        //                file.CopyTo(stream);
        //            }
        //            return Ok(new { dbPath });
        //        }
        //        else
        //        {
        //            return BadRequest();
        //        }
        //    }
        //    catch (Exception ex)
        //    {
        //        return StatusCode(500, $"Internal server error: {ex}");
        //    }
        //}

        #endregion
    }
}
