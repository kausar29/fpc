using System;
using System.Collections.Generic;
using System.Linq;
using System.Net.Http;
using System.Threading.Tasks;
using BusinessDataModel.Entities.FairShopManagement;
using BusinessDataModel.Entities.FairShopManagement.TransactionOX;
using BusinessDataModel.EntityBase;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Cors;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using RepositoryLayer.Repository.FairShopManagement.Transaction;


namespace AdminPanel.Controllers.FairShopManagement
{

    // [AllowAnonymous]
    [EnableCors("AllowSpecificOrigin")]
    [Route("api/TransactionOX")] 
    [ApiController]
    public class FSM_TransactionOXController : ControllerBase
    {
        #region Constractor

        private readonly Ifsm_transactionsOXRepository _fsm_rpstry;

        public FSM_TransactionOXController(Ifsm_transactionsOXRepository fsm_rpstry)
        {
            _fsm_rpstry = fsm_rpstry;
        }
        #endregion



        #region 
        [Route("GetFSM_Item_With_Stock")]
        [HttpGet]
        [Authorize]
        public async Task<IActionResult> GetFSM_Item_With_Stock(int? itemid, int? storeid )
        {
            var result =await _fsm_rpstry.GetFSM_Store_Wise_StockDatas(itemid, storeid );           
            return Ok(new { res = result });
        }

        [Route("GetMemberShipInformation/{punchcardno}")]
        [HttpGet] 
        public async Task<IActionResult> GetMemberShipInformation(string punchcardno)
        {
            var result = await _fsm_rpstry.GetMemberShipInformation( punchcardno);
            if (result.membertype == 1)
            {
                string year = result.doj.Year.ToString("D4");
                string month = result.doj.Month.ToString("D2");
                string imageUrl = $"{result.mainurl}EmployeePicture/{year}/{month}/{result.employeeid}/{result.photo}";

                using (HttpClient client = new HttpClient())
                {
                    HttpResponseMessage headResponse = await client.SendAsync(new HttpRequestMessage(HttpMethod.Head, imageUrl));
                    if (headResponse.IsSuccessStatusCode)
                    {
                        byte[] imageBytes = await client.GetByteArrayAsync(imageUrl);
                        string base64Image = Convert.ToBase64String(imageBytes);
                        result.memberimage = base64Image;
                    }
                }
            }
        
            return Ok(new { res = result });
        }

        [Route("AddOXTransaction")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> AddOXTransaction(List<TransactionOXModel> _addDataValue)
        {
            var  result = await  _fsm_rpstry.AddOXTransaction(_addDataValue); 
            return Ok(new { res = result });
        }
        #endregion


    }
}
