using BusinessDataModel.Entities.FairShopManagement.LadgerTransaction;
using BusinessDataModel.EntityBase;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Cors;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using RepositoryLayer.Repository.FairShopManagement.LadgerTransaction;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace AdminPanel.Controllers.FairShopManagement
{
    // [AllowAnonymous]
    [EnableCors("AllowSpecificOrigin")]
    [Route("api/FSM_Ladger")]
    [ApiController]
    public class FSM_LadgerController : ControllerBase
    {
        #region Constractor

        private readonly Ifsm_LadgerRepository _ladger_rpstry;
        private readonly Ifsm_VoucherTypeWiseAccountAssignRepository _IAccountAssign_rpstry; 
        private readonly Ifsm_VoucherTypeWiseAccountDRCRRepository _IAccountDRCR_rpstry; 
        public FSM_LadgerController(Ifsm_LadgerRepository leger_rpstry, Ifsm_VoucherTypeWiseAccountAssignRepository IAccountAssign_rpstry, Ifsm_VoucherTypeWiseAccountDRCRRepository iAccountDRCR_rpstry)
        {
            _ladger_rpstry = leger_rpstry;
            _IAccountAssign_rpstry = IAccountAssign_rpstry;
            _IAccountDRCR_rpstry = iAccountDRCR_rpstry; 
        }
        #endregion

        #region  PFLadgerDatas Date: 13/06/2024 

        [Route("CreateUpdate")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> CreateUpdate(PFLadgerDatas formDataValue)
        {
            var result =await _ladger_rpstry.AddUpdate(formDataValue); 
            return Ok(new { res = result });
        }

        [Authorize]
        [Route("GetVoucherType")]
        [HttpPost]
        public async Task<IActionResult> GetVoucherType()
        {
            var result = await _ladger_rpstry.GetVoucherTypeDatas();
            return Ok(new { res = result });
        }

        [Authorize]
        [Route("GetAccountAssignData")]
        [HttpPost]
        public async Task<IActionResult> GetAccountAssignDatas(int Id)
        {
            var result =await _ladger_rpstry.GetAccountAssignDatas(Id); 
            return Ok(new { res = result });
        }

        [Authorize]
        [Route("GetLadgerData")]
        [HttpPost]
        public async Task<IActionResult> GetLadgerDatas(string VoucherNo) 
        {
            var result =await _ladger_rpstry.GetLadgerDatas(VoucherNo);
            return Ok(new { res = result });
        }
        [Authorize]
        [Route("GetCompanyData")] 
        [HttpPost]
        public async Task<IActionResult> GetCompanyData()
        {
            var result = await _ladger_rpstry.GetCompanyData();
            return Ok(new { res = result });
        }
        #endregion

        #region VoucherTypeWiseAccountAssignRepository Date:14/06/2024
        [Route("AddUpdateAccountAssign")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> AddUpdate(VoucherTypeWiseAccountAssignDatas formDataValue)
        {
            var result =await _IAccountAssign_rpstry.AddUpdate(formDataValue);
            return Ok(new { res = result });
        }

        [Authorize]
        [Route("GetAccountHeadDatas")]
        [HttpPost]
        public async Task<IActionResult> GetAccountHeadDatas()
        {
            var result =await _IAccountAssign_rpstry.GetAccountHeadDatas();
            return Ok(new { res = result });
        }
        [Authorize]
        [Route("GetTypeWiseAccountAssignData")] 
        [HttpPost]
        public async Task<IActionResult> GetVoucherTypeWiseAccountAssignDatas(GridOptions options)
        {
            var result =await _IAccountAssign_rpstry.GetVoucherTypeWiseAccountAssignDatas(options); 
            return Ok(new { res = result });
        }
        #endregion


        #region VoucherTypeWiseAccountDRCRRepository   Date:14/06/2024 
        [Route("AddUpdateAccountDRCRData")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> AddUpdate(VoucherTypeWiseAccountDRCRData formDataValue)
        {
            var result =await _IAccountDRCR_rpstry.AddUpdate(formDataValue);
            return Ok(new { res = result });
        }

        [Authorize]
        [Route("GetAccountDRCRData")] 
        [HttpPost]
        public async Task<IActionResult> GetVoucherTypeWiseAccountDRCRDatas(GridOptions options)
        {
            var result = _IAccountDRCR_rpstry.GetVoucherTypeWiseAccountDRCRDatas(options);
            await Task.Delay(1).ConfigureAwait(true);
            return Ok(new { res = result });
        }
        #endregion 
    }
}
