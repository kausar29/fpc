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
using RepositoryLayer.Repository.FairShopManagement.Setup.Brand;

namespace AdminPanel.Controllers.FairShopManagement.Setup
{

    // [AllowAnonymous]
    [EnableCors("AllowSpecificOrigin")]
    [Route("api/FSM_Brand")]
    [ApiController]
    public class FSM_BrandController : ControllerBase
    {
        #region Constractor

        private readonly Ifsm_brandsRepository _fsm_Brand;
        public FSM_BrandController(Ifsm_brandsRepository fsm_Brand)
        {
            _fsm_Brand = fsm_Brand;
        }
        #endregion

        #region Create/Update

        [Route("CreateUpdate")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> CreateUpdate(fsm_common_info formDataValue)
        {
            Input_Output_Vm result = await _fsm_Brand.AddUpdate(formDataValue);
            return Ok(new { res = result });
        }
        #endregion

        #region GetAll

        [Authorize]
        [Route("GetAll")]
        [HttpPost]
        public async Task<IActionResult> GetAll(GridOptions options, string param1)
        {
            var result =await _fsm_Brand.GetGrid(options, param1);
            return Ok(new { res = result });
        }
        #endregion

        #region GetByID

        [Route("GetByID/{id}")]
        [Authorize]
        [HttpPost]
        public async Task<IActionResult> GetByID(string id)
        {
            var result = _fsm_Brand.GetByID(id);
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
            Input_Output_Vm result =await _fsm_Brand.Delete(formDataValue);
            return Ok(new { res = result });
        }
        #endregion
    }
}
