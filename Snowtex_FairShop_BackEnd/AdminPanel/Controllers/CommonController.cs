using BusinessDataModel.Entities;
using BusinessDataModel.Entities.FairShopManagement.Setup;
using BusinessDataModel.Entities.Security;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Cors;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using RepositoryLayer.Repository.Common;
using RepositoryLayer.Repository.FairShopManagement.Setup.TransactionType;
using System;
using System.Collections.Generic;
using System.Net.Http;
using System.Linq;
using System.Threading.Tasks;
using SkiaSharp;
using System.Diagnostics;
using System.Drawing.Printing;
using RepositoryLayer.DBConnection;

namespace AdminPanel.Controllers
{
    // [AllowAnonymous]
    [EnableCors("AllowSpecificOrigin")]
    [Route("api/Common")]
    [ApiController]
    public class CommonController : Controller
    {
        #region Constractor
        private readonly ICommonRepository _common;
        public CommonController(ICommonRepository common)
        {
            _common = common;
        }
        #endregion
        
        #region Dynamic Query      
        [Authorize]
        [Route("GetDropDownCallType/{calltype}")]
        [HttpPost]
        public async Task<IActionResult> GetDropDownCallType(string calltype)
        {

            var result = _common.GetDropDownCallType(calltype);
            //await
            await Task.Delay(1).ConfigureAwait(true);

            return Ok(new { res = result });
        }
        [Authorize]
        [Route("GetDropDownPermitCallType/{calltype}/{userid}/{rowadd}")]
        [HttpPost]
        public async Task<IActionResult> GetDropDownPermitCallType(string calltype, int userid = 0, int rowadd = 0)
        {

            var result = _common.GetDropDownPermitCallType(calltype, userid, rowadd);
            //await
            await Task.Delay(1).ConfigureAwait(true);

            return Ok(new { res = result });
        }
        #endregion

        #region User

        [Authorize]
        [Route("GetDropDownUser/{any}")]
        [HttpPost]
        public async Task<IActionResult> GetDropDownUser(string any)
        {

            if (String.Equals(any, " ") || String.Equals(any, "undefined"))
            {
                var result = _common.GetDropDownUser("");
                //await
                await Task.Delay(1).ConfigureAwait(true);

                return Ok(new { res = result });
            }
            else
            {
                var result = _common.GetDropDownUser(any);
                //await
                await Task.Delay(1).ConfigureAwait(true);

                return Ok(new { res = result });
            }



        }
        #endregion
        #region get_user_delete_permission
        [Authorize]
        [Route("get_user_delete_permission")]
        [HttpPost]
        public async Task<IActionResult> get_user_delete_permission(menu_submenu_menuactionEntity posts)
        {
            var result = _common.get_user_delete_permission((posts.id).ToString(), posts.menujson).FirstOrDefault(); ;
            await Task.Delay(1).ConfigureAwait(true);

            return Ok(new { res = result.menujson });
        }
        #endregion

        #region Fair Shop Management
        [Authorize]
        [Route("GetDropDownFSMCalculatedOperator")]
        [HttpPost]
        public async Task<IActionResult> GetDropDownFSMCalculatedOperator()
        {

            var result = _common.GetDropDownFSMCalculatedOperator();
            //await
            await Task.Delay(1).ConfigureAwait(true);

            return Ok(new { res = result });
        }
        [Authorize]
        [Route("GetDropDownFSMStockInventoryType")]
        [HttpPost]
        public async Task<IActionResult> GetDropDownFSMStockInventoryType()
        {

            var result = _common.GetDropDownFSMStockInventoryType();
            //await
            await Task.Delay(1).ConfigureAwait(true);

            return Ok(new { res = result });
        }
        [Authorize]
        [Route("GetDropDownDebitOrCredit/{id}")]
        [HttpPost]
        public async Task<IActionResult> GetDropDownDebitOrCredit(int id = 0)
        {
            var result = _common.GetDropDownDebitOrCredit(id);
            //await
            await Task.Delay(1).ConfigureAwait(true);
            return Ok(new { res = result });
        }
        [Authorize]
        [Route("GetDropDownDiscountTypeMode")]
        [HttpPost]
        public async Task<IActionResult> GetDropDownDiscountTypeMode()
        {
            var result = _common.GetDropDownDiscountTypeMode();
            //await
            await Task.Delay(1).ConfigureAwait(true);
            return Ok(new { res = result });
        }


        [Authorize]
        [Route("GetDropDownTransactionTypeMode")]
        [HttpPost]
        public async Task<IActionResult> GetDropDownTransactionTypeMode()
        {
            var result = _common.GetDropDownTransactionTypeMode();
            //await
            await Task.Delay(1).ConfigureAwait(true);
            return Ok(new { res = result });
        }
        [Authorize]
        [Route("GetDropDownRequisitionTypeMode")]
        [HttpPost]
        public async Task<IActionResult> GetDropDownRequisitionTypeMode()
        {
            var result = _common.GetDropDownRequisitionTypeMode();
            //await
            await Task.Delay(1).ConfigureAwait(true);
            return Ok(new { res = result });
        }


        #region Setup
        [Authorize]
        [Route("GetDropDownFSMMesurementUnit")]
        [HttpPost]
        public async Task<IActionResult> GetDropDownFSMMesurementUnit()
        {

            var result = _common.GetDropDownFSMMesurementUnit();
            //await
            await Task.Delay(1).ConfigureAwait(true);

            return Ok(new { res = result });
        }
        [Authorize]
        [Route("GetDropDownFSMBrand")]
        [HttpPost]
        public async Task<IActionResult> GetDropDownFSMBrand()
        {

            var result = _common.GetDropDownFSMBrand();
            //await
            await Task.Delay(1).ConfigureAwait(true);

            return Ok(new { res = result });
        }
        [Authorize]
        [Route("GetDropDownFSMItem")]
        [HttpPost]
        public async Task<IActionResult> GetDropDownFSMItem()
        {

            var result = _common.GetDropDownFSMItem();
            //await
            await Task.Delay(1).ConfigureAwait(true);

            return Ok(new { res = result });
        }

        [Authorize]
        [Route("GetDropDownFSMHierarchyGroup")]
        [HttpPost]
        public async Task<IActionResult> GetDropDownFSMHierarchyGroup()
        {

            var result = _common.GetDropDownFSMHierarchyGroup();
            //await
            await Task.Delay(1).ConfigureAwait(true);

            return Ok(new { res = result });
        }
        [Authorize]
        [Route("GetDropDownFSMGroupWiseHierarchy/{id}")]
        [HttpPost]
        public async Task<IActionResult> GetDropDownFSMGroupWiseHierarchy(string id)
        {

            var result = _common.GetDropDownFSMGroupWiseHierarchy(id);
            //await
            await Task.Delay(1).ConfigureAwait(true);

            return Ok(new { res = result });
        }
        [Authorize]
        [Route("GetDropDownFSMLocationMapping")]
        [HttpPost]
        public async Task<IActionResult> GetDropDownFSMLocationMapping()
        {
            var result = _common.GetDropDownFSMLocationMapping();
            //await
            await Task.Delay(1).ConfigureAwait(true);

            return Ok(new { res = result });
        }

        [Authorize]
        [Route("GetDropDownFSMStore")]
        [HttpPost]
        public async Task<IActionResult> GetDropDownFSMStore()
        {
            var result = _common.GetDropDownFSMStore();
            //await
            await Task.Delay(1).ConfigureAwait(true);

            return Ok(new { res = result });
        }

        [Authorize]
        [Route("GetDropDownFSMAccountHead")]
        [HttpPost]
        public async Task<IActionResult> GetDropDownFSMAccountHead()
        {
            var result = _common.GetDropDownFSMAccountHead();
            //await
            await Task.Delay(1).ConfigureAwait(true);

            return Ok(new { res = result });
        }


        [Authorize]
        [Route("GetDropDownFSMTransactionType")]
        [HttpPost]
        public async Task<IActionResult> GetDropDownFSMTransactionType()
        {
            var result = _common.GetDropDownFSMTransactionType();
            //await
            await Task.Delay(1).ConfigureAwait(true);

            return Ok(new { res = result });
        }

        [Authorize]
        [Route("GetDropDownFSMMEmployeeCategory")]
        [HttpPost]
        public async Task<IActionResult> GetDropDownFSMMEmployeeCategory() 
        {
            var result = _common.GetDropDownFSMMEmployeeCategory();
            //await
            await Task.Delay(1).ConfigureAwait(true);

            return Ok(new { res = result });
        }

        [Authorize]
        [Route("GetDropDownFSMMtiffinGuestMember")] 
        [HttpPost]
        public async Task<IActionResult> GetDropDownFSMMtiffinGuestMember()
        {
            var result = _common.GetDropDownFSMMtiffinGuestMember();
            //await
            await Task.Delay(1).ConfigureAwait(true);

            return Ok(new { res = result });
        }

        #endregion
        #region Transaction 

        [Authorize]
        [Route("GetFSMCommonDropDownItems/{parentid}/{storeid}/{locationid}/{memberid}")]
        [HttpPost]
        public async Task<IActionResult> GetFSMCommonDropDownItems(int parentid, int storeid = 0, int locationid = 0, long memberid = 0, int isDirectSale = 0 )
        {
            var result = _common.GetFSMCommonDropDownItems(parentid, storeid, locationid, memberid, isDirectSale); 
            //await
            await Task.Delay(1).ConfigureAwait(true);

            return Ok(new { res = result });
        }

        [Authorize]
        [Route("GetFSMCommonSelectByHierarchy/{calltype}/{parentid}/{storeid}/{locationid}")]
        [HttpPost]
        public async Task<IActionResult> GetFSMCommonSelectByHierarchy(string calltype, int parentid, int storeid = 0, int locationid = 0)
        {
            var result = _common.GetFSMCommonSelectByHierarchy(calltype, parentid, storeid, locationid, 0);
            //await
            await Task.Delay(1).ConfigureAwait(true);

            return Ok(new { res = result });
        }

        [Authorize]
        [Route("GetFSMItemWithSalesRates/{parentid}/{storeid}/{locationid}")]
        [HttpPost]
        public async Task<IActionResult> GetFSMItemWithSalesRates(int parentid, int storeid = 0, int locationid = 0)
        {
            var result = _common.GetFSMCommonSelectByHierarchy("Item", parentid, storeid, locationid, 1);
            //await
            await Task.Delay(1).ConfigureAwait(true);

            return Ok(new { res = result });
        }
        [Authorize]
        [Route("GetFSMItemWithSalesRateForApps/{storeid}/{locationid}/{memberid}/{itemgroupid}")]
        [HttpPost]
        public async Task<IActionResult> GetFSMItemWithSalesRateForApps(int storeid = 0, int locationid = 0, long memberid = 0, int itemgroupid = 0)
        {
            var result = _common.GetFSMCommonSelectForApps(storeid, locationid, memberid, itemgroupid);
            if (result.Count > 0)
            {
                foreach (var item in result)
                {
                    var code = item.code;
                    var productImagebase64 = await GetProductImage(code);
                    item.productImagebase64 = productImagebase64;
                }
            }
            return Ok(new { res = result });
        }
        #endregion

        // [Authorize]
        [Route("GetFSMDropDownYear")]
        [HttpGet]
        public async Task<IActionResult> GetFSMDropDownYear(int year = 0)
        {
            var result = _common.GetFSMDropDownYear(year);
            //await
            await Task.Delay(1).ConfigureAwait(true);
            return Ok(new { res = result });
        }
        [Authorize]
        [Route("GetFSMDropDownMonth")]
        [HttpPost]
        public async Task<IActionResult> GetFSMDropDownMonth()
        {
            var result = _common.GetFSMDropDownMonth();
            //await
            await Task.Delay(1).ConfigureAwait(true);
            return Ok(new { res = result });
        }

        [Authorize]
        [Route("GetDropDownAccountHead")]
        [HttpPost]
        public async Task<IActionResult> GetAccountHead(int param1 = 0)
        {
            var result = await _common.GetFSMDropDownAccountHead(param1);
            return Ok(new { res = result });
        }

        [Authorize]
        [Route("GetDashboardCardData")]
        [HttpGet] 
        public async Task<IActionResult> GetDashboardCardData() 
        {
            var result = await _common.GetDashboardCardData();
            return Ok(new { res = result });
        }

        [Authorize]
        [Route("GetSalesBenefitSummary")] 
        [HttpGet]
        public async Task<IActionResult> GetSalesBenefitSummary(int Year, int store )
        {
            var result = await _common.GetSalesBenefitSummary(Year,store);
            return Ok(new { res = result });
        }

        [Route("GetSalesBenefitSummaryExcel")]
        [HttpGet]
        public async Task<IActionResult> GetSalesBenefitSummaryExcel(int Year, int store) 
        {
            var dt = await _common.GetSalesBenefitSummaryExcel(Year, store);
            if (dt.Columns.Contains("SalesValue"))
            {
                dt.Columns["SalesValue"].ColumnName = "FPC Sales Value";
                dt.Columns["LocalValue"].ColumnName = "Local Market Value";
                dt.Columns["EmployeeBenefit"].ColumnName = "Employee Benefit";
                dt.Columns["BenefitPercentage"].ColumnName = "Benefit %";
            }
            var title = "Sales & Benefit";
            var secondTitle = "Year-"+ Year;
            return ExcelGenerator.GenerateExcel01(dt, title, secondTitle);
        }

        /*
       [HttpGet("ExportDailyProductOrder")]
       public async Task<IActionResult> GetDailyProductOrder(string? FromDate, string? ToDate, int? StoreId)  
       {
           var UserName = User?.Identity?.Name;
           var dt = await  _IStoreReportDAL.GetOrderQtyDataTable(UserName, FromDate, ToDate, StoreId);
           dt.Columns.Remove("Image");
           dt.Columns.Remove("RetailPrice");
           var title = "Daily Product Order";
           var secondTitle = "" + FromDate + " - " + ToDate + "";
           //return GenerateExcel(dt, title, secondTitle);  
           return ExcelGenerator.GenerateExcel01(dt, title, secondTitle);
       }

        */

        [Authorize]
        [Route("GetItemStock")]
        [HttpGet]
        public async Task<IActionResult> GetItemStock( int store) 
        {
            var result = await _common.GetItemStock( store);
            return Ok(new { res = result });
        }

        [Authorize]
        [Route("GetCurrentOrder")] 
        [HttpGet]
        public async Task<IActionResult> GetCurrentOrder(int store)
        {
            var result = await _common.GetCurrentOrder(store);
            return Ok(new { res = result });
        }

        [Authorize]
        [Route("GetItemTransaction")]
        [HttpGet]
        public async Task<IActionResult> GetItemTransaction(int store, string fromDate, string toDate)
        {
            var result = await _common.GetItemTransaction(store, fromDate, toDate );   
            return Ok(new { res = result });
        }

        [Authorize]
        [Route("GetItemTransactionDetails")]
        [HttpGet]
        public async Task<IActionResult> GetItemTransactionDetails(string fromDate, string ToDate, int StoreId, int ItemId, string TransactionTypeIds, string EmpCode)
        {
            var result = await _common.GetItemTransactionDetails( fromDate, ToDate, StoreId, ItemId,TransactionTypeIds,EmpCode);
            return Ok(new { res = result });
        }

        //[Authorize]
        [Route("GetTop100Beneficiary")] 
        [HttpGet]
        public async Task<IActionResult> GetTop100Beneficiary(string fromDate, string ToDate, int topPerson = 100, string empCode ="") 
        {
            var result = await _common.GetTop100Beneficiary(fromDate, ToDate, topPerson, empCode); 
            return Ok(new { res = result });
        }

        //[Authorize]
        [Route("GetBeneficiaryDetails")]
        [HttpGet]
        public async Task<IActionResult> GetBeneficiaryDetails(string fromDate, string ToDate, string EmpCode)
        {
            var result = await _common.GetBeneficiaryDetails(fromDate, ToDate, EmpCode); 
            return Ok(new { res = result });
        }
        [Route("GetOrdercollection")]
        [HttpGet]
        public async Task<IActionResult> GetOrdercollection(string fromDate, string ToDate )
        {
            var result = await _common.GetOrderCollection(fromDate, ToDate);  
            return Ok(new { res = result });
        }
        [Route("GetOrderListUserWise")]
        [HttpGet]
        public async Task<IActionResult> GetOrderListUserWise(string fromDate, string ToDate, int userid)
        {
            var result = await _common.GetOrderListUserWise(fromDate, ToDate, userid); 
            return Ok(new { res = result });
        }
        [Route("GetInvoiceTotalForCharts")]
        [HttpGet]
        public async Task<IActionResult> GetInvoiceTotalForCharts(string fromDate, string ToDate, int storeId)
        {
            var result = await _common.GetInvoiceTotalForCharts(fromDate, ToDate, storeId); 
            return Ok(new { res = result });
        }

        //[Authorize]
        [Route("GetUnpaidPayroll")] 
        [HttpGet]
        public async Task<IActionResult> GetUnpaidPayroll()
        {
            var result = await _common.GetUnpaidPayroll(); 

            var groupedResult = result
                .GroupBy(
                    x => new
                    {
                        companyId = x["Id"],
                        CompanyName = x["CompanyName"]
                    })
                .Select(group => new
                {
                    CompanyId = group.Key.companyId,
                    CompanyName = group.Key.CompanyName,
                    PayrollDetails = group.Select(item => new
                    {
                        TransactionDate = item["TransactionDate"],
                        DeliverySlipNo = item["DeliverySlipNo"],
                        TotalAmount = item["TotalAmount"],
                        EmployeeName = item["EmployeeName"],
                        EmployeeID = item["EmployeeID"],
                        MobileNo = item["MobileNo"],
                        CompanyName = item["CompanyName"]
                    }).ToList()
                }).ToList();

            return Ok(new { res = groupedResult });
        }




        private async Task<string> GetProductImage(string code)
        {

            //http://192.168.15.5:98/uploadFiles/ProductImage/0003.JPG
            string imageUrl = $"http://192.168.15.5:98/uploadFiles/ProductImage/{code}.JPG";
            var Image = string.Empty;
            using (HttpClient client = new HttpClient())
            {
                HttpResponseMessage headResponse = await client.SendAsync(new HttpRequestMessage(HttpMethod.Head, imageUrl));
                if (headResponse.IsSuccessStatusCode)
                {
                    byte[] imageBytes = await client.GetByteArrayAsync(imageUrl);
                    string base64Image = Convert.ToBase64String(imageBytes);
                    Image = base64Image;
                }
            }
            return Image;
        }
        #endregion

        //[Authorize]
        [Route("GetInventoryCommonData")]
        [HttpGet]
        public async Task<IActionResult> GetInventoryCommonData(int loadoption, string param1="", string param2="", string param3 ="")
        {
            var result = await _common.GetInventoryCommonData(loadoption, param1, param2, param3);  
            return Ok(new { res = result });
        }


    }
}
