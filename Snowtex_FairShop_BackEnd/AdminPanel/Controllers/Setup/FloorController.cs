using BusinessDataModel.Entities.Setup;
using BusinessDataModel.EntityBase;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Cors;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using RepositoryLayer.IRepository;
using RepositoryLayer.Repository.SEC_Floor;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace AdminPanel.Controllers.Setup
{
    // [AllowAnonymous]
    [EnableCors("AllowSpecificOrigin")]
    [Route("api/Floor")]
    [ApiController]
    public class FloorController : Controller
    {
        #region Constractor

        private readonly Isec_floorsRepository _sec_bu_floor;
        public FloorController(Isec_floorsRepository sec_bu_floor)
        {
            _sec_bu_floor = sec_bu_floor;
        }
        #endregion
        #region Create/Update
       
        [Route("CreateUpdate")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> CreateUpdate(sec_bu_floorEntity sec_bu_floor)
        {
            string result = _sec_bu_floor.AddUpdate(sec_bu_floor);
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

            var result = _sec_bu_floor.GetGrid(options, param1);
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

            var result = _sec_bu_floor.GetByID(id).FirstOrDefault();
            await Task.Delay(1).ConfigureAwait(true);

            return Ok(new { res = result });
        }
        #endregion
        #region Delete
       
        [Route("Delete")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> Delete(sec_bu_floorEntity sec_bu_floor)
        {
            string result = _sec_bu_floor.Delete(sec_bu_floor);

            //await
            await Task.Delay(1).ConfigureAwait(true);

            return Ok(new { res = result });
        }
        #endregion
    }
}
