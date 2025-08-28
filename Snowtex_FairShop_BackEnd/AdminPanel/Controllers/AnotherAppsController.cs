using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Data;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using AdminPanel.ViewModel;
using BusinessDataModel.Entities.Setup;
using System.Data.SqlClient;
using Microsoft.AspNetCore.Authorization;
using RepositoryLayer.IRepository;
using AdminPanel.Utility;
using Microsoft.IdentityModel.Tokens;
using System.Text;
using System.IdentityModel.Tokens.Jwt;
using Microsoft.Extensions.Configuration;
using System.Security.Claims;
using Wangkanai.Detection.Services;
using BusinessDataModel.Entities.FairShopManagement;
using RepositoryLayer.Repository.AnotherApps;
using RepositoryLayer.Repository.FairShopManagement.Transaction;
using RepositoryLayer.DBConnection;
using BusinessDataModel.EntityBase;
using System.Net.Http;
using Newtonsoft.Json;
using BusinessDataModel.Entities.FairShopManagement.Setup;
using System.Net;
using System.IO;

namespace AdminPanel.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AnotherAppsController : ControllerBase
    {

        private IConfiguration _config;
        private readonly IAnotherAppsRepository _rptry_AnotherApps;
        private readonly IDataManager _datamanager;
        private readonly Isec_userinfosRepository _isec_Userinfos;
        private readonly IHttpContextAccessor _httpContextAccessor;
        private readonly IDetectionService _detectionService;
        private readonly EnCryptDecrypt enCryptDecrypt = new EnCryptDecrypt();
        private readonly Ifsm_transactionsRepository _fsm_rpstry;
        private readonly ConnectionManager _connectionManager;
        private readonly HttpClient _httpClient;

        #region Constractor
        public AnotherAppsController(IAnotherAppsRepository rptry_AnotherApps,Isec_userinfosRepository isec_Userinfos,
            IHttpContextAccessor httpContextAccessor, IConfiguration config, IDetectionService detectionService, Ifsm_transactionsRepository fsm_rpstry, 
            ConnectionManager connectionManager, HttpClient httpClient, IDataManager IDataManager) 
        {
            _config = config;
            _rptry_AnotherApps = rptry_AnotherApps;
            _isec_Userinfos = isec_Userinfos;
            _httpContextAccessor = httpContextAccessor;
            _detectionService = detectionService;
            _fsm_rpstry = fsm_rpstry;
            _connectionManager = connectionManager;
            _httpClient = httpClient;
            _datamanager = IDataManager; 
        }
        #endregion


        //AppDoLogin

        [Route("PostRegisterUser")]
        [HttpPost]
        public async Task<IActionResult> PostRegisterUser([FromBody] RegisterVm register)
        {            
            string result;
            int i = 3;
            ApprLoginVm userInfo = _isec_Userinfos.GetByUserName(register.UserName, register.EmployeeCode).FirstOrDefault();
            userInfo ??= new ApprLoginVm();
            if (userInfo.Id == 0)
            {
                userInfo.UserTypeId = 3;
                userInfo.UserName = register.UserName;
                userInfo.FullName = register.FullName;
                userInfo.EmployeeID = register.EmployeeCode;
                userInfo.Password = register.Password;
                result = _isec_Userinfos.RegisterUser(userInfo,1);
                i = 1;
            }
            else if (userInfo.Id>0 && userInfo.UserName.ToLower() == register.UserName.ToLower() && string.IsNullOrEmpty(userInfo.EmployeeID))
            {
                //userInfo.FullName = register.FullName;
                userInfo.EmployeeID = register.EmployeeCode;
                result = _isec_Userinfos.RegisterUser(userInfo,1);
                i = 2;
            }
            await Task.Delay(1).ConfigureAwait(true);
            return Ok(i);
        }
        [Route("GetRandomToken")]
        [HttpGet]
        public async Task<IActionResult> GetRandomToken(string empCode, string tokenNumber)
        {
            int Id = 3300;
            string UserName = string.Empty;
            ApprLoginVm userInfo = _isec_Userinfos.GetByUserName(UserName, empCode).FirstOrDefault();
            if (userInfo != null && !string.IsNullOrEmpty(tokenNumber))
            {
                userInfo.TokenID = tokenNumber;
                string result = _isec_Userinfos.RegisterUser(userInfo,2);
                Id = 1;
            }
            await Task.Delay(1).ConfigureAwait(true);
            return Ok(Id);

        }
        [Route("DoCentralLogin")]
        [HttpPost]
        public IActionResult DoCentralLogin([FromBody] sec_userinfosEntity sec_userinfo/*string loginToken*/)
        {
          int typeno = 0;
            
            sec_userinfosEntity sec_userinfos = new sec_userinfosEntity { };                       
            IActionResult response = Unauthorized();
            if(!string.IsNullOrEmpty(sec_userinfo.tokenid) && sec_userinfo.tokenid.Substring(0, 7).ToLower() == "station")
            {
                typeno = 1;
                sec_userinfos.username = sec_userinfo.tokenid;
                sec_userinfos.password = "1234";
            }
            if(!string.IsNullOrEmpty(sec_userinfo.tokenid) && sec_userinfo.tokenid.Substring(0, 7).ToLower() != "station")
            {
                string tokenNumber = enCryptDecrypt.DecryptString(sec_userinfo.tokenid);
                string[] words = tokenNumber.Split('_');
                string empCode = words[0].ToLower();
                tokenNumber = words[1];
                sec_userinfos.employeeid = empCode;
                sec_userinfos.tokenid = tokenNumber;
            }
            sec_userinfos.macaddress = GetMacAddress();
            sec_userinfos.osname = GetOSName();
            sec_userinfos.ipaddress = _httpContextAccessor.HttpContext.Connection.RemoteIpAddress.ToString();
            sec_userinfos.devicename = GetDeviceInfo();
            var user = _isec_Userinfos.ChechUser(sec_userinfos).ToList();


            if (user[0].dmltypename == "Success")
            {
                var tokenString = GenerateJSONWebToken(user,typeno);
                HttpContext.Session.SetString("JWToken", tokenString);

                response = Ok(new { token = tokenString,typeno });
            }
            else
            {
                response = Ok(new { status = user[0].dmltypename,typeno });
            }

            return response;
        }
        #region This

        #region GenerateToken
        private string GenerateJSONWebToken(List<sec_userinfosEntity> userInfo,int typeNo)
        {
            var securityKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_config["Jwt:Key"]));
            var credentials = new SigningCredentials(securityKey, SecurityAlgorithms.HmacSha256);

            var fullPath = "";
            if (userInfo[0].photo == null)
            {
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
                new Claim("typeno",typeNo.ToString())
            };

            var token = new JwtSecurityToken(
                _config["Jwt:Issuer"],
                _config["Jwt:Audience"],
                claims,
                expires: DateTime.Now.AddHours(1).ToLocalTime(),
                signingCredentials: credentials
                );
            return new JwtSecurityTokenHandler().WriteToken(token);
        }
        #endregion

        #region Auto Scheduler Api

        [Route("GetAutoSchedulerDropDownPayroll")]
        [HttpGet]
        public async Task<IActionResult> GetAutoSchedulerDropDownPayroll()
        {
            var result =  _rptry_AnotherApps.GetDropDownPayroll(-1);
            await Task.Delay(1).ConfigureAwait(true);
            return Ok( new { res = _rptry_AnotherApps.GetDropDownPayroll(-1) });
        }

        [Route("PostAutoSchedulerCreateUpdateAllEmployee")]
        [HttpPost]
        public async Task<IActionResult> PostAutoSchedulerCreateUpdateAllEmployee(fsm_item_select_vm _dataValue)
        {
            //string result = await _rptry_AnotherApps.CreateUpdateAllEmployee(_dataValue);

            //await Task.Delay(1).ConfigureAwait(true);
            return Ok(await _rptry_AnotherApps.CreateUpdateAllEmployee(_dataValue));
        }

        [Route("GetSalaryDeduction/{payrollid}/{year}/{month}")]
        [HttpGet] // using for payroll software
        public async Task<IActionResult> GetSalaryDeduction(int payrollid, int year, int month)
        {
            //return Ok(_isec_Userinfos.GetSalaryDeduction(payrollid, year, month));
            //var kvkjkd = await _rptry_AnotherApps.GetFPCAutoDeductionToPayroll(payrollid, year, month, 0);
            return Ok(await _rptry_AnotherApps.GetFPCAutoDeductionToPayroll(payrollid, year, month, 0));

        }
        [Route("GetAutoSchedulerFPCPaymentDone/{year}/{month}/{userid}")]
        [HttpPost]
        public async Task<IActionResult> GetAutoSchedulerFPCPaymentDone(int year, int month, int userid = 0)
        {
            //string result = await _rptry_AnotherApps.GetFPCAutoDeductionToPayroll(-1,year, month, userid);
            // await Task.Delay(1).ConfigureAwait(true);
            return Ok(await _rptry_AnotherApps.GetFPCAutoDeductionToPayroll(-1, year, month, userid));
        }

        [Route("GetAutoSchedulerFPCPaidInformation")]
        [HttpPost]
        public async Task<IActionResult> GetAutoSchedulerFPCPaidInformation()
        {
            return Ok(await _rptry_AnotherApps.GetFPCPaidInformationFromPayroll(-1));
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
        #endregion
        #region get requisition punchcard 
        [Route("GetRequsitionListByPunch/{punchcardno}/{date}")] 
        [HttpGet] 
        public async Task<IActionResult> GetRequsitionListByPunch(string punchcardno , string date )  
        {
            var result = await _fsm_rpstry.GetRequsitionListByPunch( punchcardno, date );      
    
            return Ok(new { res = result });
        }

        #endregion

        [Route("GetCheckVersionAndDownloadApp")] 
        [HttpGet]
        public IActionResult GetChecVersionAndDownloadApp(string version) 
        {

           
            string appLink = @"DECLARE @varsion nvarchar(MAX) = '" + version + "';  select top 1 	Version version,	ApkLink	apkLink,Massages massages,	Remarks remarks from  AppVersionControlDatas where Active=1 AND Type= 1  and  version!= @varsion order by Id desc";

          
                var Conn = new SqlConnection( _connectionManager.GetFairCon());  
                var dt = new DataTable();
                List<Dictionary<string, string>> _objList = new List<Dictionary<string, string>>();
                try
                {
                    using (var command = Conn.CreateCommand())
                    {
                        command.CommandText = appLink;
                        command.CommandType = CommandType.Text;
                        command.CommandTimeout = 600000;
                        Conn.Open();
                        using (var reader = command.ExecuteReader())
                        {
                            dt.Load(reader);
                            foreach (DataRow d in dt.Rows)
                            {
                                Dictionary<string, string> list = new Dictionary<string, string>();
                                foreach (DataColumn dc in dt.Columns)
                                {
                                    list[dc.ToString()] = d[dc].ToString();
                                }
                                _objList.Add(list);
                            }
                        }
                    }
                }
                catch (SqlException ex)
                {
                    ex.ToString();
                }
                finally
                {
                    Conn.Close();
                }
            if (_objList.Count > 0)
            {
                return Ok(new { data = _objList[0] });
            }
            else
            {
                return Ok(new { data = new { version = "", apkLink = "", massages = "This version already exists.", remarks = ""}});
            }
           

        }
        [Route("GetCheckVersionAndDownloadAppByType")]
        [HttpGet]
        [Authorize]
        public IActionResult GetChecVersionAndDownloadApp(string version, int Type=1  )
        {


            string appLink = @"DECLARE @varsion nvarchar(MAX) = '" + version + "', @Type INT = "+Type+";  select top 1 	Version version,	ApkLink	apkLink,Massages massages,	Remarks remarks from  AppVersionControlDatas where Active=1 AND TYPE = @Type  and  version!= @varsion order by Id desc";


            var Conn = new SqlConnection(_connectionManager.GetFairCon());
            var dt = new DataTable();
            List<Dictionary<string, string>> _objList = new List<Dictionary<string, string>>();
            try
            {
                using (var command = Conn.CreateCommand())
                {
                    command.CommandText = appLink;
                    command.CommandType = CommandType.Text;
                    command.CommandTimeout = 600000;
                    Conn.Open();
                    using (var reader = command.ExecuteReader())
                    {
                        dt.Load(reader);
                        foreach (DataRow d in dt.Rows)
                        {
                            Dictionary<string, string> list = new Dictionary<string, string>();
                            foreach (DataColumn dc in dt.Columns)
                            {
                                list[dc.ToString()] = d[dc].ToString();
                            }
                            _objList.Add(list);
                        }
                    }
                }
            }
            catch (SqlException ex)
            {
                ex.ToString();
            }
            finally
            {
                Conn.Close();
            }
            if (_objList.Count > 0)
            {
                return Ok(new { data = _objList[0] });
            }
            else
            {
                return Ok(new { data = new { version = "", apkLink = "", massages = "This version already exists.", remarks = "" } });
            }
        }

        [Route("GetFPCCurrentStock")]
        [HttpGet]
        [Authorize]
        public IActionResult GetFPCCurrentStock(int storeid = 0 ) 
        {
            string query = @"EXEC FSM_Inventory_Current_Balace "+ storeid + "";
            var Conn = new SqlConnection(_connectionManager.GetFairCon());
            var dt = new DataTable();
            List<Dictionary<string, string>> _objList = new List<Dictionary<string, string>>();

            try
            {
                using (var command = Conn.CreateCommand())
                {
                    command.CommandText = query;
                    command.CommandType = CommandType.Text;
                    command.CommandTimeout = 600000;
                    Conn.Open();
                    using (var reader = command.ExecuteReader())
                    {
                        dt.Load(reader);
                        foreach (DataRow d in dt.Rows)
                        {
                            Dictionary<string, string> list = new Dictionary<string, string>();
                            foreach (DataColumn dc in dt.Columns)
                            {
                                list[dc.ToString()] = d[dc].ToString();
                            }
                            _objList.Add(list);
                        }
                    }
                }

                // Group by StoreId and StoreName
                var groupedResult = _objList
                    .GroupBy(item => new { StoreId = item["StoreId"], StoreName = item["StoreName"] })
                    .Select(group => new
                    {
                        StoreId = group.Key.StoreId,
                        StoreName = group.Key.StoreName,
                        Items = group.ToList()
                    }).ToList();

                return Ok(new { data = groupedResult });
            }
            catch (SqlException ex)
            {
                ex.ToString();
                return StatusCode(500, "Internal server error");
            }
            finally
            {
                Conn.Close();
            }
        }


        [Route("GetLastStockQty")]
        [HttpGet]
        //[Authorize]
        public async Task<IActionResult> GetLastStockQty()
        {
            string apiUrl = "http://192.168.1.232:96/api/GetLastStockQty";
            var response = await _httpClient.GetAsync(apiUrl);
            if (response.IsSuccessStatusCode)
            {
                var jsonData = await response.Content.ReadAsStringAsync();
                var stockItems = JsonConvert.DeserializeObject<List<ItemData>>(jsonData);
                // http://192.168.1.232:96/assert/Benson_HedgesRed_BackGround_Remove.jpg 

                foreach (var item in stockItems)
                {
                    if (!string.IsNullOrEmpty(item.ImageUrl))
                    {
                        try
                        {
                            string imageUrl = "http://192.168.1.232:96/" + item.ImageUrl;
                            byte[] imageBytes = await _httpClient.GetByteArrayAsync(imageUrl);
                            item.ImageBase64 = Convert.ToBase64String(imageBytes);
                        }
                        catch (Exception ex)
                        {
                            item.ImageBase64 = null; 
                        }
                    }
                }
                return Ok(stockItems);
            }
            else
            {
                return StatusCode((int)response.StatusCode, "Error fetching stock data.");
            }


        }

        [Route("SendMessage")]
        [HttpPost]
        public  IActionResult SendMessage(string mobilenumber, string message) 
        {
            // Get the IP address of the caller
            var ipAddress = HttpContext.Connection.RemoteIpAddress?.ToString();

            // Get the Origin header if it exists
            var origin = HttpContext.Request.Headers["Origin"].ToString();

            return Ok(new { res = ipAddress }); 
        }

        private string PostOTPMessageSendEx1(string mobilenumber, string mgsTxt, decimal amount) 
        {
            string result = "";
            WebRequest request = null;
            HttpWebResponse response = null;
            try
            {
                String token = "109961539011714988341103396fe6f1b0a8060560cb748eb2d36"; 
                String message = System.Uri.EscapeUriString(mgsTxt); 
                String url = "http://api.greenweb.com.bd/api.php?token=" + token + "&to=" + mobilenumber + "&message=" + message;
                request = WebRequest.Create(url);

                // Send the 'HttpWebRequest' and wait for response.
                response = (HttpWebResponse)request.GetResponse();
                Stream stream = response.GetResponseStream();
                Encoding ec = System.Text.Encoding.GetEncoding("utf-8");
                StreamReader reader = new
                System.IO.StreamReader(stream, ec);
                result = reader.ReadToEnd();
                //Console.WriteLine(result);
                reader.Close();
                stream.Close();
            }
            catch (Exception exp)
            {
                result = exp.ToString();
            }
            finally
            {
                if (response != null)
                    response.Close();
            }

            return mgsTxt;
        }


        [Route("PostFPCTransactionAmount")]
        [HttpPost]
        public async Task<IActionResult> PostFPCTransactionAmount(List<long> ReferIdList) 
        {
            string getSp = @"FSM_Return_FPC_Amount_Select";
                List<SqlParameter> parameterList = new List<SqlParameter>();
                parameterList.Add(new SqlParameter("@ReferIdList", await _datamanager.ListToDataTable((from a in ReferIdList
                                                                                                       select new FPCReferIdModel(){Id=a,Amount=0 }).ToList()))); 

                SqlParameter[] parameters = parameterList.ToArray();
                var list = await  _datamanager.ReturnListBySP<FPCReferIdModel>(_datamanager.GetFairCon(), getSp, parameters);
                return Ok(list); 
        }
        #region Short Leave Gate Pass Checking
        [Route("GetShortLeaveGatePassChecking")] 
        [HttpGet]
        public async Task<IActionResult> GetShortLeaveGatePassChecking(string punchCardNo, int punchType)
        {
            return Ok(await _rptry_AnotherApps.GetEmployeeShortLeaveStatued(punchCardNo, punchType));
        }
        #endregion
    }
}
