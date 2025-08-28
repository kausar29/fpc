using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using BusinessDataModel.Entities.FairShopManagement.Setup;
using BusinessDataModel.EntityBase;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Cors;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using RepositoryLayer.Repository.FairShopManagement.PolicyManagement.VoucherWiseAccDRCRAssign;

namespace AdminPanel.Controllers.FairShopManagement.PolicyManagement 
{

    // [AllowAnonymous]
    [EnableCors("AllowSpecificOrigin")]
    [Route("api/FSM_VoucherTypeWiseAccDRCRAssign")]
    [ApiController]
    public class FSM_VoucherTypeWiseAccDRCRAssignController : ControllerBase
    {
        #region Constractor

        private readonly Ifsm_voucherWiseAccDRCRAssignRepository _fsm_Voucher;
        public FSM_VoucherTypeWiseAccDRCRAssignController(Ifsm_voucherWiseAccDRCRAssignRepository fsm_Voucher)
        {
            _fsm_Voucher = fsm_Voucher; 
        }
        #endregion 

        #region Create/Update

        [Route("CreateUpdate")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> CreateUpdate(fsm_common_info formDataValue)
        {
            Input_Output_Vm result = await _fsm_Voucher.AddUpdate(formDataValue);
            return Ok(new { res = result });
        }
        #endregion

        #region GetAll

        [Authorize]
        [Route("GetAll")]
        [HttpPost]
        public async Task<IActionResult> GetAll(GridOptions options, string param1)
        {
            var result =await _fsm_Voucher.GetGrid(options, param1);
            return Ok(new { res = result });
        }
        #endregion

        #region GetByID

        [Route("GetByID/{id}")]
        [Authorize]
        [HttpPost]
        public async Task<IActionResult> GetByID(string id)
        {
            var result = _fsm_Voucher.GetByID(id);
            await Task.Delay(1).ConfigureAwait(true);
            return Ok(new { res = result });
        }
        #endregion

        #region Delete

        [Route("Delete")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> Delete(fsm_common_info formDataValue)
        {
            Input_Output_Vm result =await _fsm_Voucher.Delete(formDataValue);
            return Ok(new { res = result });
        }
        #endregion
    }
}
