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


namespace AdminPanel.Controllers.FairShopManagement
{

    // [AllowAnonymous]
    [EnableCors("AllowSpecificOrigin")]
    [Route("api/FSM_EmployeeCreditPolicy")]
    [ApiController]
    public class FSM_EmployeeCreditPolicyController : ControllerBase
    {
        #region Constractor

        private readonly Ifsm_employeeCreditPolicysRepository _fsm_rpstry;
        public FSM_EmployeeCreditPolicyController(Ifsm_employeeCreditPolicysRepository fsm_rpstry)
        {
            _fsm_rpstry = fsm_rpstry;
        }
        #endregion

        #region Create/Update

        [Route("CreateUpdate")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> CreateUpdate(fsm_sales_rates formDataValue)
        {
            Input_Output_Vm result =await _fsm_rpstry.AddUpdate(formDataValue);
            return Ok(new { res = result });
        }
        #endregion

        #region GetAll

        [Authorize]
        [Route("GetAll")]
        [HttpPost]
        public async Task<IActionResult> GetAll(GridOptions options, string param1)
        {
            var result =await _fsm_rpstry.GetGrid(options, param1);
           
            return Ok(new { res = result });
        }
        #endregion

        #region GetByID

        [Route("GetByID/{id}")]
        [Authorize]
        [HttpPost]
        public async Task<IActionResult> GetByID(string id)
        {
            var result = _fsm_rpstry.GetByID(id);
            await Task.Delay(1).ConfigureAwait(true);
            return Ok(new { res = result });
        }
        #endregion

        #region Delete

        [Route("Delete")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> Delete(fsm_sales_rates formDataValue)
        {
            Input_Output_Vm result = await _fsm_rpstry.Delete(formDataValue);
            return Ok(new { res = result });
        }
               


        #endregion
    }
}
