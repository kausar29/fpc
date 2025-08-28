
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
using RepositoryLayer.Repository.FairShopManagement.Setup.MesurementUnit;

namespace AdminPanel.Controllers.FairShopManagement.Setup
{

    // [AllowAnonymous]
    [EnableCors("AllowSpecificOrigin")]
    [Route("api/FSM_MesurementUnt")]
    [ApiController]
    public class FSM_MesurementUntController : ControllerBase
    {
        #region Constractor

        private readonly Ifsm_mesurementUnitsRepository _fsm_mesurement_unts;
        public FSM_MesurementUntController(Ifsm_mesurementUnitsRepository fsm_mesurement_unts)
        {
            _fsm_mesurement_unts = fsm_mesurement_unts;
        }
        #endregion

        #region Create/Update

        [Route("CreateUpdate")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> CreateUpdate(fsm_common_info formDataValue)
        {
            Input_Output_Vm result = await _fsm_mesurement_unts.AddUpdate(formDataValue);
            return Ok(new { res = result });
        }
        #endregion

        #region GetAll

        [Authorize]
        [Route("GetAll")]
        [HttpPost]
        public async Task<IActionResult> GetAll(GridOptions options, string param1)
        {
            var result =await _fsm_mesurement_unts.GetGrid(options, param1);
            return Ok(new { res = result });
        }
        #endregion

        #region GetByID

        [Route("GetByID/{id}")]
        [Authorize]
        [HttpPost]
        public async Task<IActionResult> GetByID(string id)
        {
            var result = _fsm_mesurement_unts.GetByID(id);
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
            Input_Output_Vm result =await _fsm_mesurement_unts.Delete(formDataValue);
            return Ok(new { res = result });
        }
        #endregion
    }
}
