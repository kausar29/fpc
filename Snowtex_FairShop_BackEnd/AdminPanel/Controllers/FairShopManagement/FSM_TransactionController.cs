using System;
using System.Collections.Generic;
using System.Linq;
using System.Net.Http;
using System.Threading.Tasks;
using BusinessDataModel.Entities.FairShopManagement;
using BusinessDataModel.EntityBase;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Cors;
using Microsoft.AspNetCore.Mvc;
using RepositoryLayer.Repository.FairShopManagement.DeliveryPoint;
using RepositoryLayer.Repository.FairShopManagement.Transaction;
using System.Drawing.Printing;
using System.Runtime.InteropServices;
using System.Diagnostics;
using BusinessDataModel.Entities.FairShopManagement.Mail;
using DocumentFormat.OpenXml.Wordprocessing;
using AdminPanel.Hubs;
using Microsoft.AspNetCore.SignalR;
using System.Drawing;

namespace AdminPanel.Controllers.FairShopManagement
{

    // [AllowAnonymous]
    [EnableCors("AllowSpecificOrigin")]
    [Route("api/FSM_Transaction")]
    [ApiController]
    public class FSM_TransactionController : ControllerBase
    {
        #region Constractor

        private readonly Ifsm_transactionsRepository _fsm_rpstry;
        private readonly Ifsm_deliverypointRepository _fsm_deliveryrpstry;
        private readonly IHubContext<NotificationHubs> _hubContext;
        private readonly INotificationMessageDal _messageDal;  
        public FSM_TransactionController(Ifsm_transactionsRepository fsm_rpstry, Ifsm_deliverypointRepository fsm_deliveryrpstry
            , IHubContext<NotificationHubs> hubContext, INotificationMessageDal messageDal)
        {
            _fsm_rpstry = fsm_rpstry;
            _fsm_deliveryrpstry = fsm_deliveryrpstry;
            _hubContext = hubContext;
            _messageDal = messageDal; 
        }
        #endregion

        #region Sales Rate And Transaction Function
        #region quantity with salerate
        [Authorize]
        [Route("GetSalesRateOnlyPOSByItems/{itemid}/{storeid}/{locationid}")]
        [HttpPost]//int itemid, string storeid, string styleid
        public async Task<IActionResult> GetSalesRateOnlyPOSByItems(int itemid, int storeid = 0, int locationid = 0)
        {
            var result = await _fsm_rpstry.GetDateWiseSalesRateOnlyPOS(itemid, storeid, locationid);
            return Ok(new { res = result });
        }

        [Authorize]
        [Route("GetSalesRateByMember/{itemid}/{storeid}/{memberid}")]
        [HttpPost]//int itemid, string storeid, string styleid
        public async Task<IActionResult> GetSalesRateByMember(int itemid, int storeid = 0, long memberid = 0)
        {
            var result = await _fsm_rpstry.GetDateWiseSalesRateByMember(itemid, storeid,memberid);
            return Ok(new { res = result });
        }

        [Authorize]
        [Route("GetSalesRateByMemberbulk/{memberid}")]
        [HttpPost]//int itemid, string storeid, string styleid
        public async Task<IActionResult> GetSalesRateByMemberbulk(List<int> itemidList,  long memberid = 0)
        {
            var result = await _fsm_rpstry.GetDateWiseSalesRateByMember_bulk(itemidList, memberid);
            return Ok(new { res = result });
        }

        #endregion

        #region only quantity
        [Authorize]
        [Route("GetQuantityOnlyPOSByItems/{itemid}/{storeid}/{locationid}")]
        [HttpPost]
        public async Task<IActionResult> GetQuantityOnlyPOSByItems(int itemid, int storeid = 0, int locationid = 0)
        {
            var result = (await _fsm_rpstry.GetDateWiseSalesRateOnlyPOS(itemid, storeid, locationid)).quantity;
            return Ok(new { res = result });
        }
        [Authorize]
        [Route("GetQuantityByMember/{itemid}/{storeid}/{memberid}")]
        [HttpPost]
        public async Task<IActionResult> GetQuantityByMember(int itemid, int storeid = 0,long memberid=0)
        {
            var result = await _fsm_rpstry.GetDateWiseSalesRateByMember(itemid, storeid, memberid);
            return Ok(new { res = result });
        }
        #endregion
        [Authorize]
        [Route("GetLocationTrackingByRack/{id}")]
        [HttpPost]
        public async Task<IActionResult> GetLocationTrackingByRack(int id)
        {
            var result =await _fsm_rpstry.GetLocationTrackingByRack(id);          
            return Ok(new { res = result });
        }
        [Authorize]
        [Route("GetTransaction_Checking_ByMember/{id}/{itemgroupid}/{requisitiontype}")]
        [HttpPost]
        public async Task<IActionResult> GetTransaction_Checking_ByMember(long id, int itemgroupid, int requisitiontype, DateTime? transactiondate)
        {
            var result = await _fsm_rpstry.GetTransaction_Checking_ByMember(id, itemgroupid, requisitiontype, transactiondate);
            return Ok(new { res = result });
        }
        #endregion

        #region Set Add to Cart By Scanner
        [Route("GetAddToCartByScanner")]
        [Authorize]
        [HttpPost]
        public async Task<IActionResult> GetAddToCartByScanner(fsm_item_select_vm itemVm,int storeid = 0, int locationid = 0, int countno = 0)
        {
            itemVm.id = countno+1;
            var result = await _fsm_rpstry.GetAddToCartByScanner(itemVm, storeid, locationid);
            return Ok(new { res = result });
        }
        #endregion

        #region MemberShip Information By Id
        //[AllowAnonymous]
        [Route("GetMemberShipInformation/{id}/{userId}")]
        [Authorize]
        [HttpPost]
        public async Task<IActionResult> GetMemberShipInformation(string id = "", int userId = 0, int punchcardno = 0)
        {
            var result = await _fsm_rpstry.GetMemberShipInformation(id, userId, punchcardno);
            if (result.membertype == 1)
            {
                string year = result.doj.Year.ToString("D4");
                string month = result.doj.Month.ToString("D2");
                string imageUrl = $"{result.mainurl}EmployeePicture/{year}/{month}/{result.employeeid}/{result.photo}";

                try
                {
                    using (HttpClient client = new HttpClient())
                    {
                        HttpResponseMessage headResponse = await client.SendAsync(new HttpRequestMessage(HttpMethod.Head, imageUrl));
                        if (headResponse.IsSuccessStatusCode)
                        {
                            byte[] imageBytes = await client.GetByteArrayAsync(imageUrl);
                            string base64Image = Convert.ToBase64String(imageBytes);
                            result.memberimage = base64Image;
                        }
                        else
                        {
                            result.memberimage = "";
                        }
                    }
                }
                catch (HttpRequestException ex)
                {
                    result.memberimage = $"";
                }
                catch (Exception ex)
                {
                    result.memberimage = $"";
                }
            }

            return Ok(new { res = result });
        }

        #endregion

        #region Create/Update
        [Route("InvoiceGenerateByPOS")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> InvoiceGenerateByPOS(transaction_vm formDataValue)
        {
            formDataValue.transactiontype = 2;
            formDataValue.requistiontype = 1;
            formDataValue.adminyesno = 1;
            formDataValue.completed = 1;
            Input_Output_Vm result = await _fsm_rpstry.AddUpdatePOS(formDataValue);
            return Ok(new { res = result });
        }

        [Route("CreateUpdate")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> CreateUpdate(transaction_vm formDataValue)
        {
            Input_Output_Vm result = await _fsm_rpstry.AddUpdate(formDataValue);
            return Ok(new { res = result });
        }
        #endregion

        //Your order is unavailable after 1:00 PM!!

        #region Update Delivery Point

        [Route("DeliveryPointUpdate")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> DeliveryPointUpdate(transaction_vm locationUpdateVm)
        {
            Input_Output_Vm result =await _fsm_rpstry.DeliveryPointUpdate(locationUpdateVm);
            return Ok(new { res = result });
        }
        #endregion

        #region Processing Cost Operation
        [Route("GetProcessingCost/{id}")]
        [Authorize]
        [HttpPost]
        public async Task<IActionResult> GetProcessingCost(long id)
        {
            var result = await _fsm_rpstry.GetProcessingCost(id);
            return Ok(new { res = result });
        }
        [Route("PostProcessingCostSave")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> PostProcessingCostSave(transaction_vm _fdvm)
        {
            Input_Output_Vm result = await _fsm_rpstry.PostProcessingCostSave(_fdvm);
            return Ok(new { res = result });
        }
        #endregion

        #region Invoice Status Chanaged
        [Authorize]
        [Route("GetTRNInvoiceStatusChanged")]
        [HttpPost]
        public async Task<IActionResult> GetTRNInvoiceStatusChanged(fsm_approval_status_changed invoiceinfoVm)
        {
            var result =await _fsm_rpstry.InvoiceStatusChanaged(invoiceinfoVm);
            return Ok(new { res = result });
        }
        #endregion

        #region Create Invoice Return

        [Route("InvoiceReturnAdd")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> InvoiceReturnAdd(transaction_vm formDataValue)
        {
            Input_Output_Vm result = await  _fsm_rpstry.InvoiceReturnAdd(formDataValue);
            return Ok(new { res = result });
        }
        #endregion

        #region Delivery Point Operation
        [Route("GetDeliveryPoint/{transactiondate}/{membershipno}/{userid}/{cardtype}")]
        [Authorize]
        [HttpPost]
        public async Task<IActionResult> GetDeliveryPoint(string transactiondate, string membershipno = "", int userid = 0, int cardtype = 0)
        {
            var result = await _fsm_rpstry.DeliveryPointBulk( membershipno, cardtype, userid);

           // var result =await _fsm_rpstry.DeliveryPoint(transactiondate, membershipno, cardtype, userid);
            return Ok(new { res = result });
        }






        [Route("PostDeliveryDone")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> PostDeliveryDone(transaction_vm _fdvm)
        {
           
            Input_Output_Vm result =await _fsm_rpstry.NewDeliveryDone( _fdvm.id,
                                                   _fdvm.payrollid,
                                                   _fdvm.transactiontype,
                                                   _fdvm.transactiondate,
                                                   _fdvm.totalamount,
                                                   _fdvm.payrollconnectid.Value,
                                                   _fdvm.userid);
            return Ok(new { res = result });
        }

   


        #endregion

        #region GetByID
        [Route("GetByID/{id}")]
        [Authorize]
        [HttpPost]
        public async Task<IActionResult> GetByID(long id)
        {
            var result =await _fsm_rpstry.GetByID(id);
            return Ok(new { res = result });
        }

        #endregion

        #region Invoice Information
        [Route("GetInvoiceNumberInformation")]
        [Authorize]
        [HttpPost]
        public async Task<IActionResult> GetInvoiceNumberInformation(GridOptions options, string fromdate = null, string todate = null,
            string invoiceno = "0", string storeid = "-1", string locationid = "0", string completed = null, string transactionType = "0",string requisitionType="0")
        {
            fromdate = string.IsNullOrEmpty(fromdate) ? DateTime.Today.ToString("yyyy-MM-dd") : fromdate;
            todate = string.IsNullOrEmpty(todate) ? DateTime.Today.ToString("yyyy-MM-dd") : todate;
            var result =await _fsm_rpstry.GetAllInvoiceNumber(options, "0", fromdate, todate, invoiceno, transactionType, requisitionType, "0", locationid, storeid, completed);
          
            return Ok(new { res = result });
        }

        [Authorize]
        [Route("GetAllInvoiceNo")]
        [HttpPost]
        public async Task<IActionResult> GetAllInvoiceNumber(GridOptions options, string param1 = null, string param2 = null,
            string param3 = null, string param4 = null, string param5 = null, string param6 = null, string param7 = null, string param8 = null, string param9 = null)
        {
            var result = await _fsm_rpstry.GetAllInvoiceNumber(options, param1, param2, param3, param4, param5, param6, param7, param8, param9, "-1");
          
            return Ok(new { res = result });
        }

        [Authorize]
        [Route("GetTRNConfirmation")]
        [HttpPost]
        public async Task<IActionResult> GetTRNConfirmation(GridOptions options, string param1 = null, string param2 = null,
            string param3 = null, string param4 = null, string param5 = null, string param6 = null, string param7 = null, string param8 = null, string param9 = null,string param10="0")
        {
            var result =await _fsm_rpstry.GetAllInvoiceNumber(options, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, 1);
           
            return Ok(new { res = result });
        }
        [Authorize] 
        [Route("GetLocationMapingLockerAssign")] 
        [HttpPost]
        public async Task<IActionResult> GetLocationMapingLockerAssign(GridOptions options, string param1 = null, string param2 = null,
            string param3 = null, string param4 = null, string param5 = null, string param6 = null, string param7 = null, string param8 = null, string param9 = null, string param10 = "0")
        {
            var result = await _fsm_rpstry.GetLocationMapingLockerAssign(options, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, 1);

            return Ok(new { res = result });
        }
        [Authorize]
        [Route("GetLocationMapingLockerAssignedList")]
        [HttpPost]
        public async Task<IActionResult> GetLocationMapingLockerAssignedList(GridOptions options, string param1 = null, string param2 = null,
            string param3 = null, string param4 = null, string param5 = null, string param6 = null, string param7 = null, string param8 = null, string param9 = null, string param10 = "0")
        {
            var result = await _fsm_rpstry.GetLocationMapingLockerAssignedList(options, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, 1);

            return Ok(new { res = result }); 
        }

        [Authorize]
        [Route("GetTRNDelivery")]
        [HttpPost]
        public async Task<IActionResult> GetTRNDelivery(GridOptions options, string param1 = null, string param2 = null,
            string param3 = null, string param4 = null, string param5 = null, string param6 = null, string param7 = null, string param8 = null, string param9 = null, string param10 = "-1")
        {
            var result =await _fsm_rpstry.GetAllInvoiceNumber(options, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, 2);
            
            return Ok(new { res = result });
        }
        [Authorize]
        [Route("GetTRNPackaging")]
        [HttpPost]
        public async Task<IActionResult> GetTRNPackaging(GridOptions options, string param1 = null, string param2 = null,
          string param3 = null, string param4 = null, string param5 = null, string param6 = null, string param7 = null, string param8 = null, string param9 = null, string param10 = "-1")
        {
            var result =await _fsm_rpstry.GetAllInvoiceNumber(options, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, 4);
           
            return Ok(new { res = result });
        }
        [Route("GetDeductionInvoiceNumberInformation")]
        [Authorize]
        [HttpPost]
        public async Task<IActionResult> GetDeductionInvoiceNumberInformation(GridOptions options, string fromdate = null, string todate = null,
           string invoiceno = "0", string storeid = "-1", string locationid = "0", string transactionType = "0", string requisitionType = "0")
        {
            fromdate = string.IsNullOrEmpty(fromdate) ? DateTime.Today.ToString("yyyy-MM-dd") : fromdate;
            todate = string.IsNullOrEmpty(todate) ? DateTime.Today.ToString("yyyy-MM-dd") : todate;
            var result =await _fsm_rpstry.GetAllInvoiceNumber(options, "0", fromdate, todate, invoiceno, transactionType, requisitionType, "0", locationid, storeid,"1",3);
          
            return Ok(new { res = result });
        }
        #endregion

        #region GetByInvoiceNumber
        [Authorize]
        [Route("GetByInvoiceNumber/{storeid}/{invoicenumber}/{transactiondate}/{transactiontype}")]
        [HttpPost]
        public async Task<IActionResult> GetByInvoiceNumber(int storeid, string invoicenumber, string transactiondate, int transactiontype)
        {
            var result =await _fsm_rpstry.GetByInvoiceNumber(storeid,invoicenumber, transactiondate, transactiontype);
            return Ok(new { res = result });
        }
        #endregion

        #region GetOTP
        [Route("GetOTP/{mobilenumber}/{userid}/{amount}")]
        [Authorize]
        [HttpPost]
        public async Task<IActionResult> GetOTP(string mobilenumber, int userid, decimal amount)
        {
            var result = await _fsm_rpstry.GetOTP(mobilenumber, userid, amount);
            return Ok(new { res = result });
        }

        #endregion
        #region time settings

        [HttpGet("GetTimeIntervals")]
        public IActionResult GetTimeIntervals()
        {
            var intervals = TimeSettings.GetTimeIntervals();

            var formattedIntervals = intervals.Select(interval => new TimeInterval
            {
                Start = interval.StartTimeSpan.ToString(@"hh\:mm"),
                End = interval.EndTimeSpan.ToString(@"hh\:mm")
            }).ToList();

            return Ok(formattedIntervals);
        }

        [HttpPost("SetTimeIntervals")]
        public IActionResult SetTimeIntervals( List<TimeInterval> intervals)
        {
            var parsedIntervals = intervals.Select(interval => new TimeInterval
            {
                Start = interval.StartTimeSpan.ToString(@"hh\:mm"),
                End = interval.EndTimeSpan.ToString(@"hh\:mm")
            }).ToList();

            TimeSettings.SetTimeIntervals(parsedIntervals);
            return NoContent();
        }

        [HttpGet("GetLockMessage")]
        public IActionResult GetLockMessage()
        {
            var message = TimeSettings.GetLockMessage();
            return Ok(message);
        }

        // POST api/lockmessage
        [HttpPost("SetLockMessage")] 
        public IActionResult SetLockMessage( string newMessage)
        {
            if (string.IsNullOrWhiteSpace(newMessage))
            {
                return BadRequest("Message cannot be empty.");
            }

            TimeSettings.SetLockMessage(newMessage);
            return NoContent();
        }

        [HttpGet("availableTime")]
        public IActionResult IsTimeAvailable()
        {
            bool isAvailable = TimeSettings.IsCurrentTimeWithinRange();
            return Ok(isAvailable);
        }

        #region Delivery Point Date:24/08/2024

        #endregion
        // _fsm_deliveryrpstry
        [Route("GetFSMDeliveryItem")]
        //[Authorize]
        [HttpPost]
        public async Task<IActionResult> GetFSMDeliveryItem(int? NumberType, string? MemberCardNumberOrEmpID, string? InvoiceNumber)
        {
            var result = await _fsm_deliveryrpstry.GetFSMDeliveryItem(NumberType, MemberCardNumberOrEmpID,InvoiceNumber);
            var groupedData = result.GroupBy(item => item["id"])
            .Select(group => new
            {
                InvoiceNumber = group.FirstOrDefault()["InvoiceNumber"],
                Id = group.Key,
                TransactionDate = group.FirstOrDefault()["TransactionDate"],
                Items = group.ToList()
            })
            .ToList();

            //if (NumberType.HasValue && NumberType.Value < 3)
            //{
                if (groupedData.Any() && groupedData.First().Items.Any())
                {
                    var firstGroup = groupedData.First();
                    var firstItem = firstGroup.Items.First();
                    string newUserImage = await GetMemberImage(firstItem["EmployeeID"].ToString());
                    firstItem["UserImage"] = newUserImage;
                }
           // }
            return Ok(new { res = groupedData });
        }


        #endregion
        private async Task<string> GetMemberImage(string Employeeid )  
        {
            var result = await _fsm_rpstry.GetMemberShipInformation(Employeeid, 0, 0);
            string year = result.doj.Year.ToString("D4");
            string month = result.doj.Month.ToString("D2");
            string imageUrl = $"{result.mainurl}EmployeePicture/{year}/{month}/{result.employeeid}/{result.photo}";
            var userImage = string.Empty; 
            using (HttpClient client = new HttpClient())
            {
                HttpResponseMessage headResponse = await client.SendAsync(new HttpRequestMessage(HttpMethod.Head, imageUrl));
                if (headResponse.IsSuccessStatusCode)
                {
                    byte[] imageBytes = await client.GetByteArrayAsync(imageUrl);
                    string base64Image = Convert.ToBase64String(imageBytes);
                    userImage = base64Image;
                }
            }
            return userImage;
        }

        #region TransactionSummary By Memberber Date:29/08/2024
        [Route("GetTransactionSummaryByMemberShipId/{membershipId}")]
        [Authorize]
        [HttpPost]
        public async Task<IActionResult> GetTransactionSummaryByMemberShipId(long membershipId)
        {
            var result = await _fsm_rpstry.GetTransactionSummaryByMemberShipId(membershipId); 
            return Ok(new { res = result });
        }

        #endregion

        #region GetByInvoiceNumberForCancel
        [Authorize]
        [Route("GetByInvoiceNumberForCancel/{storeid}/{invoicenumber}/{transactiondate}/{transactiontype}")]
        [HttpPost]
        public async Task<IActionResult> GetByInvoiceNumberForCancel(int storeid, string invoicenumber, string transactiondate, int transactiontype) 
        {
            var result = await _fsm_rpstry.GetByInvoiceNumberForCancel(storeid, invoicenumber, transactiondate, transactiontype); 
            return Ok(new { res = result });
        }
        #endregion

        #region Create Invoice Cancel

        [Route("InvoiceCancel")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> InvoiceCancel(transaction_vm formDataValue)
        {
            Input_Output_Vm result = await _fsm_rpstry.InvoiceCancel(formDataValue); 
            return Ok(new { res = result });
        }

        [Route("GetCancelledInvoice")]
        [Authorize]
        [HttpPost]
        public async Task<IActionResult> GetCancelledInvoice(GridOptions options, string fromdate = null, string todate = null,
        string invoiceno = "0", string storeid = "-1", string locationid = "0", string completed = null, string transactionType = "0", string requisitionType = "0")
        {
            fromdate = string.IsNullOrEmpty(fromdate) ? DateTime.Today.ToString("yyyy-MM-dd") : fromdate;
            todate = string.IsNullOrEmpty(todate) ? DateTime.Today.ToString("yyyy-MM-dd") : todate;
            var result = await _fsm_rpstry.GetAllInvoiceNumber(options, "0", fromdate, todate, invoiceno, transactionType, requisitionType, "0", locationid, storeid, completed);

            return Ok(new { res = result });
        }


        #endregion
        #region add Or delete Item From Requisition date: 05/10/2024

        [Route("DeleteOrderItem")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> DeleteOrderItem(item_add_delete_vm obj)  
        {
            Input_Output_Vm result = await _fsm_rpstry.DeleteOrderItem(obj); 
            return Ok(new { res = result });
        }
        [Route("AddOrderItem")] 
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> AddOrderItem(item_add_delete_vm obj)
        {
            Input_Output_Vm result = await _fsm_rpstry.AddOrderItem(obj);
            return Ok(new { res = result });
        }

        #endregion

        [Route("GetRequsitionListByPunch/{punchcardno}/{userid}")]
        [HttpGet]
        //[Authorize]
        public async Task<IActionResult> GetRequsitionListByPunch(string punchcardno, int userid = 0) 
        {
            var result = await _fsm_rpstry.GetRequsitionListByPunchPrint(punchcardno,  userid); 

            return Ok(result ); 
        }

        [Route("GetBillGenerateData")]
        [HttpGet]
        [Authorize]
        public async Task<IActionResult> GetBillGenerateData(int StoreId, DateTime Fromdate, DateTime Todate, long MemberId, int userid = 0)
        {
            var result = await _fsm_rpstry.GetBillGenerateData( StoreId,  Fromdate,  Todate,  MemberId);
            return Ok(result);
        }
        [Route("GetDailyBillData")]
        [HttpGet]
        [Authorize]
        public async Task<IActionResult> GetDailyBillData(int StoreId, DateTime Fromdate, DateTime Todate, long MemberId, int userid = 0, int Approval = -1)
        {
            if (Fromdate == DateTime.MinValue)
            {
                Fromdate = new DateTime(DateTime.Now.Year, DateTime.Now.Month, 1);
            }

            if (Todate == DateTime.MinValue)
            {
                Todate = DateTime.Now.Date;
            }
            var result = await _fsm_rpstry.GetDailyBillData(StoreId, Fromdate, Todate, MemberId, Approval);
            return Ok(result);
        } 


        [Route("PostBillGenerate/{userid}/{storeid}/{membershipId}")] 
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> PostBillGenerate(int userid, int storeid, long membershipId, List<FPCReferIdModel> obj)
        {
            var result = await _fsm_rpstry.PostBillGenerateData(userid, storeid, membershipId, obj); 
            return Ok(result);
        }

        [Route("PostSingleBillApproval/{userid}/{LedgerId}")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> PostSingleBillApproval(int userid,  long LedgerId)
        {
            var result = await _fsm_rpstry.SaveSingleBillApproval(userid, LedgerId); 
            return Ok(result);
        }

        [Route("PostBulkBillApproval/{userid}/{LedgerIdList}")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> PostBulkBillApproval(int userid, string LedgerIdList)
        {
            var result = await _fsm_rpstry.SaveBulkBillApproval(userid, LedgerIdList);
           

            var permitUser = await _messageDal.GetPermitUserForBillApproved();

            var result_ = await _messageDal.SaveNotificationMessage(new NotificationMessage { Id =0, MessageText ="A New Bill Approved.", Icon ="", UserId = userid });
            if (Int64.Parse(result_.ResultID) > 0)
            {
                foreach (var p in permitUser)
                {
                    var sentresult = await _messageDal.SaveSentMessageHistory(new NotificationMessage { Id = Int64.Parse(result_.ResultID) , UserId = userid, ReceiverUserId = p.PermitUserId });
                    if (Int64.Parse(sentresult.ResultID) > 0)
                    {
                        var msg = (await _messageDal.GetUserWiseMessage(userid, Int64.Parse(sentresult.ResultID))).FirstOrDefault(); 

                        await _messageDal.sendMessageToUser( p.PermitUserId, Int64.Parse(sentresult.ResultID) , msg.MessageText ,  "",  "");  
                    }
                }
            }

            //return Ok("");
            return Ok(result); 
        }


        [Route("PostUserWiseMessage/{userid}")]
        [HttpPost]
        [Authorize] 
        public async Task<IActionResult> PostUserWiseMessage(int userid) 
        {
            var msg = await _messageDal.GetUserWiseMessage(userid, 0);
            return Ok(msg);
        }


        [Route("SaveMessageChangeStatus/{userid}/{Ids}")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> SaveMessageChangeStatus(int userid, string Ids)
        {
            NotificationMessage obj = new NotificationMessage()
            {
                UserId = userid,
                MessageIds = Ids
            };
            var msg = await _messageDal.SaveMessageChangeStatus(obj);
            return Ok(msg);
        }
    }
}
