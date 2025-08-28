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
using RepositoryLayer.Repository.FairShopManagement.Setup.Store_Wise_Item;

namespace AdminPanel.Controllers.FairShopManagement.Setup
{

    // [AllowAnonymous]
    [EnableCors("AllowSpecificOrigin")]
    [Route("api/FSM_StoreWiseItem")]
    [ApiController]
    public class FSM_StoreWiseItemController : ControllerBase
    {
        #region Constractor

        private readonly Ifsm_store_Wise_ItemsRepository _fsm_Store_Wise_Item;
        public FSM_StoreWiseItemController(Ifsm_store_Wise_ItemsRepository fsm_Store_Wise_Item)
        {
            _fsm_Store_Wise_Item = fsm_Store_Wise_Item;
        }
        #endregion

        #region Create/Update

        [Route("CreateUpdate")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> CreateUpdate(fsm_store_wise_item formDataValue)
        {
            Input_Output_Vm result = await _fsm_Store_Wise_Item.AddUpdate(formDataValue);
            return Ok(new { res = result });
        }
        #endregion

        #region GetAll

        [Authorize]
        [Route("GetAll")]
        [HttpPost]
        public async Task<IActionResult> GetAll(GridOptions options, string param1)
        {
            var result =await _fsm_Store_Wise_Item.GetGrid(options, param1);
            return Ok(new { res = result });
        }
        #endregion

        #region GetByID

        [Route("GetByID/{id}")]
        [Authorize]
        [HttpPost]
        public async Task<IActionResult> GetByID(string id)
        {
            var result = _fsm_Store_Wise_Item.GetByID(id);
            await Task.Delay(1).ConfigureAwait(true);
            return Ok(new { res = result });
        }
        #endregion

        #region Delete

        [Route("Delete")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> Delete(fsm_store_wise_item formDataValue)
        {
            Input_Output_Vm result = await _fsm_Store_Wise_Item.Delete(formDataValue);
            return Ok(new { res = result });
        }
        #endregion
    }
}
