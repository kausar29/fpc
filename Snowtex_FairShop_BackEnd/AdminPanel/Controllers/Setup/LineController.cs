using BusinessDataModel.Entities.Setup;
using BusinessDataModel.EntityBase;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Cors;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using RepositoryLayer.IRepository;
using RepositoryLayer.Repository.SEC_Line;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace AdminPanel.Controllers.Setup
{
    // [AllowAnonymous]
    [EnableCors("AllowSpecificOrigin")]
    [Route("api/Line")]
    [ApiController]
    public class LineController : Controller
    {
        #region Constractor

        private readonly Isec_linesRepository _sec_bu_line;
        public LineController(Isec_linesRepository sec_bu_line)
        {
            _sec_bu_line = sec_bu_line;
        }
        #endregion

        #region Create/Update
        // [AllowAnonymous]
        [Route("CreateUpdate")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> CreateUpdate(sec_bu_lineEntity sec_bu_line)
        {
            string result = _sec_bu_line.AddUpdate(sec_bu_line);
            //await
            await Task.Delay(1).ConfigureAwait(true);
            return Ok(new { res = result });
        }
        #endregion

        #region GetAll
        // [AllowAnonymous]
        [Authorize]
        [Route("GetAll")]
        [HttpPost]
        public async Task<IActionResult> GetAll(GridOptions options, string param1)
        {

            var result = _sec_bu_line.GetGrid(options, param1);
            //await
            await Task.Delay(1).ConfigureAwait(true);

            return Ok(new { res = result });
        }
        #endregion
        #region GetByID
        // [AllowAnonymous]
        [Route("GetByID/{id}")]
        [Authorize]
        [HttpPost]
        public async Task<IActionResult> GetByID(string id)
        {

            var result = _sec_bu_line.GetByID(id).FirstOrDefault();
            await Task.Delay(1).ConfigureAwait(true);

            return Ok(new { res = result });
        }
        #endregion
        #region Delete
        // [AllowAnonymous]
        [Route("Delete")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> Delete(sec_bu_lineEntity sec_bu_line)
        {
            string result = _sec_bu_line.Delete(sec_bu_line);

            //await
            await Task.Delay(1).ConfigureAwait(true);

            return Ok(new { res = result });
        }
        #endregion
    }
}
