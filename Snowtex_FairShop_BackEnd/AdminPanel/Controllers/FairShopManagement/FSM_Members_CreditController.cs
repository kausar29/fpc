using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using BusinessDataModel.Entities.FairShopManagement;
using BusinessDataModel.Entities.FairShopManagement.Setup;
using BusinessDataModel.EntityBase;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Cors;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using RepositoryLayer.Repository.FairShopManagement.Members_Credit;

namespace AdminPanel.Controllers.FairShopManagement
{

    // [AllowAnonymous]
    [EnableCors("AllowSpecificOrigin")]
    [Route("api/FSM_Members_Credit")]
    [ApiController]
    public class FSM_Members_CreditController : ControllerBase
    {
        #region Constractor

        private readonly Ifsm_members_CreditsRepository _fsm_rpstry;
        public FSM_Members_CreditController(Ifsm_members_CreditsRepository fsm_rpstry)
        {
            _fsm_rpstry = fsm_rpstry;
        }
        #endregion

        #region Member Credit Add

        [Route("MemberCreditAdd")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> MemberCreditAdd(fsm_member_info formDataValue)
        {
            Input_Output_Vm result = await _fsm_rpstry.MemberCreditAdd(formDataValue);
            return Ok(result);
        }
        [Authorize]
        [Route("GetBalanceHistory")]
        [HttpPost]
        public async Task<IActionResult> GetBalanceHistory(GridOptions options, long memberid, int year)
        {
            var result = _fsm_rpstry.GetBalanceHistory(options, memberid, year);
            //await
            await Task.Delay(1).ConfigureAwait(true);
            return Ok(new { res = result });
        }
        
        #endregion

        #region Create/Update

        [Route("CreateUpdate")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> CreateUpdate(fsm_member_credit_vm formDataValue)
        {
            Input_Output_Vm result = await _fsm_rpstry.AddUpdate(formDataValue);
            //await
            await Task.Delay(1).ConfigureAwait(true);
            return Ok(result);
        }
        #endregion
        #region ApprovingUpdated

        [Route("ApprovingUpdated")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> ApprovingUpdated(search_by_pymorm_vm formDataValue)
        {
            Input_Output_Vm result = await _fsm_rpstry.ApprovingUpdated(formDataValue);
            return Ok(result);
        }
        #endregion

        #region Get Year Closing
        [Authorize]
        [Route("GetYearClosing")]
        [HttpPost]
        public async Task<IActionResult> GetYearClosing(int year, int userid, Guid adloginid)
        {
            var result = _fsm_rpstry.GetYearClosing(year, userid, adloginid);
            await Task.Delay(1).ConfigureAwait(true);
            return Ok(result);
        }
        #endregion

        #region GetAll

        [Authorize]
        [Route("GetAll")]
        [HttpPost]
        public async Task<IActionResult> GetAll(GridOptions options, int payrollid, int year, int month, int userid, Guid adloginid, string membershipno = "", bool yesno = false)
        {
            var result =await _fsm_rpstry.GetGrid(options, payrollid, year, month, userid, adloginid, 0, 1, 1, membershipno, yesno);
            return Ok(new { res = result });
        }
        #endregion
    }
}
