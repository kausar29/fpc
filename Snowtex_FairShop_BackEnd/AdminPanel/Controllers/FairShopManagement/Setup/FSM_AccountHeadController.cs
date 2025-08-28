using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using BusinessDataModel.Entities.FairShopManagement.Setup;
using BusinessDataModel.Entities.Setup;
using BusinessDataModel.EntityBase;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Cors;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using RepositoryLayer.Repository.FairShopManagement.Setup.AccountHead;

namespace AdminPanel.Controllers.FairShopManagement.Setup
{

    // [AllowAnonymous]
    [EnableCors("AllowSpecificOrigin")]
    [Route("api/FSM_AccountHead")]
    [ApiController]
    public class FSM_AccountHeadController : ControllerBase
    {
        #region Constractor

        private readonly Ifsm_AccountHeadsRepository _fsm_accounthead;
        public FSM_AccountHeadController(Ifsm_AccountHeadsRepository fsm_accounthead)
        {
            _fsm_accounthead = fsm_accounthead;
        }
        #endregion

        #region Create/Update

        [Route("CreateUpdate")]
        [HttpPost]
        [Authorize]
        // public async Task<IActionResult> CreateUpdate(fsm_common_info formDataValue) => Ok(new { res = await _fsm_accounthead.AddUpdate(formDataValue) });
        public async Task<IActionResult> CreateUpdate(fsm_common_info formDataValue)
        {
            Input_Output_Vm result = await _fsm_accounthead.AddUpdate(formDataValue);
            return Ok(new { res = result });
        }

        #endregion

        #region GetAll

        [Authorize]
        [Route("GetAll")]
        [HttpPost]
        public async Task<IActionResult> GetAll(GridOptions options, string param1)
        {
            var result =await _fsm_accounthead.GetGrid(options, param1);
            return Ok(new { res = result });
        }
        #endregion

        #region GetByID

        [Route("GetByID/{id}")]
        [Authorize]
        [HttpPost]
        public async Task<IActionResult> GetByID(string id)
        {
            var result = _fsm_accounthead.GetByID(id);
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
            Input_Output_Vm result = await _fsm_accounthead.Delete(formDataValue);
            return Ok(new { res = result });
        }
        #endregion
    }
}
