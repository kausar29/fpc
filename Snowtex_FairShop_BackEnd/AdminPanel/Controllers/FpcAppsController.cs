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
using RepositoryLayer.Repository.Common;

namespace AdminPanel.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class FpcAppsController : ControllerBase 
    {
        private readonly ICommonRepository _common;
        #region Constractor 
        public FpcAppsController( ICommonRepository common ) 
        {
            _common = common;
        }
        #endregion
        [Authorize]
        [Route("GetFSMItemWithSalesRate/{storeid}/{locationid}/{memberid}/{itemgroupid}")]
        [HttpPost]
        public async Task<IActionResult> GetFSMItemWithSalesRateForApps(int storeid = 0, int locationid = 0, long memberid = 0, int itemgroupid = 0)
        {
            var result = await _common.GetItemByMemberId(storeid, locationid, memberid, itemgroupid); 
            if (result.Count > 0)
            {
                foreach (var item in result)
                {
                    var code = item.code;
                    var productImagebase64 = await _common.GetProductImage(code);
                    item.productImagebase64 = productImagebase64; 
                }
            }

            var groupedResult = result
                .GroupBy(x => new { x.itemgroupid, x.itemgroupname })
                .Select(g => new fsm_item_select_vm
                {
                    itemgroupid = g.Key.itemgroupid,
                    itemgroupname = g.Key.itemgroupname,
                    itemList = g.Where(x=>x.value>0).ToList()
                })
                .ToList(); 
            return Ok(new { res = groupedResult }); 
        }

        [Authorize]
        [Route("GetSalesRateByMemberbulk/{memberid}")]
        [HttpPost]
        public async Task<IActionResult> GetSalesRateByMemberbulk(List<int> itemidList, long memberid = 0)
        {
            var result = await _common.GetDateWiseSalesRateByMember_bulk(itemidList, memberid);
            var groupedResult = result
                .GroupBy(x => new { x.itemgroupid, x.itemgroupname })
                .Select(g => new fsm_item_select_vm
                {
                    itemgroupid = g.Key.itemgroupid,
                    itemgroupname = g.Key.itemgroupname,
                    itemList = g.ToList()
                })
                .ToList();
            return Ok(new { res = groupedResult }); 
        }

        [Route("GetOrderAvailableTime")]
        [HttpGet]
        public async Task<IActionResult> GetOrderAvailableTime(long memberid)
        {
            var result = await _common.OrderAvailableTime(memberid); 
            return Ok(new { res = result }); 
        }

        [Route("SaveInvoiceList")] 
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> SaveInvoiceList(transaction_vm formDataValue)
        {
            var  result = await _common.SaveInvoiceList(formDataValue);
            return Ok(new { res = result }); 
        }

        #region Smoking Apps Date: 09/07/2025 
        [Route("GetExcuteAllSmokeProc")]
        [HttpGet]
        public async Task<IActionResult> ExcuteAllSmokeProc()
        {
            var result = await _common.ExcuteAllSmokeProc();
            return Ok(new { res = result });
        }
        #endregion


        [Route("Happyness_Data_Entry")]
        [HttpPost]
        public async Task<IActionResult> Happyness_Data_Entry(HappinessDataEntry formDataValue)
        {
            var apiUrl = "http://192.168.1.232:98/api/Happyness_Data_Entry";

            // Prepare the payload
            var payload = formDataValue; 

            using (var httpClient = new HttpClient())
            {
                httpClient.DefaultRequestHeaders.Clear();
                httpClient.DefaultRequestHeaders.Add("Accept", "application/json");

                var jsonContent = new StringContent(
                    Newtonsoft.Json.JsonConvert.SerializeObject(payload),
                    System.Text.Encoding.UTF8,
                    "application/json"
                );

                // Post to external API
                var response = await httpClient.PostAsync(apiUrl, jsonContent);

                if (response.IsSuccessStatusCode)
                {
                    var apiResponse = await response.Content.ReadAsStringAsync();
                    return Ok(new { res = "Success", data = apiResponse });
                }
                else
                {
                    return StatusCode((int)response.StatusCode, new { res = "Failed to call external API", data ="" });
                }
            }
        }


        [Route("GetHappynessProblemList")]
        [HttpGet]
        public async Task<IActionResult> GetHappynessProblemList()
        {
            string apiUrl = "http://192.168.1.232:98/api/GetHappynessProblemList";

            using (var httpClient = new HttpClient())
            {
                try
                {
                    var response = await httpClient.GetAsync(apiUrl);
                    if (response.IsSuccessStatusCode)
                    {
                        var result = await response.Content.ReadAsStringAsync();
                        return Ok(result); // Returns the API response
                    }
                    else
                    {
                        return StatusCode((int)response.StatusCode, "External API error");
                    }
                }
                catch (Exception ex)
                {
                    return StatusCode(500, $"Internal server error: {ex.Message}");
                }
            }
        }




    }

    public class HappinessDataEntry
    {
        public string EmployeeCode { get; set; }
        public int Ishappyunhappy { get; set; }
        public int ProblemId { get; set; }
        public decimal Rating_percentage { get; set; }
    }

}
