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
using RepositoryLayer.Repository.FairShopManagement.EmployeeCreditPolicy;
using RepositoryLayer.Repository.FairShopManagement.PolicyManagement.VoucherWiseAccDRCRAssign;

namespace AdminPanel.Controllers.FairShopManagement
{

    // [AllowAnonymous]
    [EnableCors("AllowSpecificOrigin")]
    [Route("api/FSM_Policy")]
    [ApiController]
    public class FSM_PolicyController : ControllerBase
    {
        #region Constractor

        private readonly Ifsm_bs_policyDatasRepository _fsm_rpstry;
        public FSM_PolicyController(Ifsm_bs_policyDatasRepository fsm_rpstry)
        {
            _fsm_rpstry = fsm_rpstry;
        }
        #endregion 

        #region Create/Update
        [Route("CreateUpdate")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> CreateUpdate(FSM_BS_PolicyViewModel formDataValue)
        {
            Input_Output_Vm result = await _fsm_rpstry.AddUpdate(formDataValue);
            return Ok(new { res = result });
        }
        #endregion

        #region GetAll
        [Authorize]
        [Route("GetAll")]
        [HttpPost]
        public async Task<IActionResult> GetAll(GridOptions options, string param1)
        {
            var result = await _fsm_rpstry.GetGrid(options, param1);

            return Ok(new { res = result });
        }
        #endregion




    }
}
