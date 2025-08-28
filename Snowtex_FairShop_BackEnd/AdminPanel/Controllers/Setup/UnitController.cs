using BusinessDataModel.Entities.Setup;
using BusinessDataModel.EntityBase;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Cors;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using RepositoryLayer.IRepository;
using RepositoryLayer.Repository.SEC_Unit;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace AdminPanel.Controllers.Setup
{
    // [AllowAnonymous]
    [EnableCors("AllowSpecificOrigin")]
    [Route("api/Unit")]
    [ApiController]
    public class UnitController : Controller
    {
        #region Constractor

        private readonly Isec_unitsRepository _sec_bu_unit;
        public UnitController(Isec_unitsRepository sec_bu_unit)
        {
            _sec_bu_unit = sec_bu_unit;
        }
        #endregion

        #region Create/Update
        
        [Route("CreateUpdate")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> CreateUpdate(sec_bu_unitEntity sec_bu_unit)
        {
            string result = _sec_bu_unit.AddUpdate(sec_bu_unit);
            //await
            await Task.Delay(1).ConfigureAwait(true);
            return Ok(new { res = result });
        }
        #endregion

        #region GetAll
        
        [Authorize]
        [Route("GetAll")]
        [HttpPost]
        public async Task<IActionResult> GetAll(GridOptions options, string param1)
        {

            var result = _sec_bu_unit.GetGrid(options, param1);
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

            var result = _sec_bu_unit.GetByID(id).FirstOrDefault();
            await Task.Delay(1).ConfigureAwait(true);

            return Ok(new { res = result });
        }
        #endregion

        #region Delete
        
        [Route("Delete")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> Delete(sec_bu_unitEntity sec_bu_unit)
        {

            string result = _sec_bu_unit.Delete(sec_bu_unit);

            //await
            await Task.Delay(1).ConfigureAwait(true);

            return Ok(new { res = result });
        }
        #endregion
    }
}
