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
using RepositoryLayer.Repository.FairShopManagement.Setup.Store;


namespace AdminPanel.Controllers.FairShopManagement.Setup
{

    // [AllowAnonymous]
    [EnableCors("AllowSpecificOrigin")]
    [Route("api/FSM_Store")]
    [ApiController]
    public class FSM_StoreController : ControllerBase
    {
        #region Constractor

        private readonly Ifsm_storesRepository _fsm_stores;
        public FSM_StoreController(Ifsm_storesRepository fsm_stores)
        {
            _fsm_stores = fsm_stores;
        }
        #endregion

        #region Create/Update

        [Route("CreateUpdate")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> CreateUpdate(fsm_storevm formDataValue)
        {
            Input_Output_Vm result = await _fsm_stores.AddUpdate(formDataValue);
            return Ok(new { res = result });
        }
        #endregion

        #region GetAll

        [Authorize]
        [Route("GetAll")]
        [HttpPost]
        public async Task<IActionResult> GetAll(GridOptions options, string param1)
        {
            var result =await _fsm_stores.GetGrid(options, param1);
            //await
            await Task.Delay(1).ConfigureAwait(true);
            return Ok(new { res = result });
        }
        #endregion

        #region GetByID

        [Route("GetByID/{id}")]
        [Authorize]
        [HttpPost]
        public async Task<IActionResult> GetByID(string id)
        {
            var result = _fsm_stores.GetByID(id);
            await Task.Delay(1).ConfigureAwait(true);
            return Ok(new { res = result });
        }
        #endregion

        #region Delete

        [Route("Delete")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> Delete(fsm_storevm formDataValue)
        {
            Input_Output_Vm result =await _fsm_stores.Delete(formDataValue);
            return Ok(new { res = result });
        }
        #endregion
    }
}
