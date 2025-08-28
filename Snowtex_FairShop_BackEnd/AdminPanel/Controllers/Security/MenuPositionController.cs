using BusinessDataModel.Entities.Security;
using BusinessDataModel.EntityBase;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Cors;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using RepositoryLayer.Repository.SEC_SA_MenuPosition;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace AdminPanel.Controllers.Security
{
    // [AllowAnonymous]
    [EnableCors("AllowSpecificOrigin")]
    [Route("api/MenuPosition")]
    [ApiController]
    public class MenuPositionController : Controller
    {
        #region Constractor

        private readonly Isec_sa_menupositionRepository _sec_sa_menuposition;
        public MenuPositionController(Isec_sa_menupositionRepository sec_sa_menuposition)
        {
            _sec_sa_menuposition = sec_sa_menuposition;
        }
        #endregion

        #region Create/Update
       
        [Route("CreateUpdate")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> CreateUpdate(sec_sa_menupositionEntity sec_sa_menuposition)
        {
            string result = _sec_sa_menuposition.AddUpdate(sec_sa_menuposition);
            //await
            await Task.Delay(1).ConfigureAwait(true);
            return Ok(new { res = result });
        }
        #endregion

        #region GetAll
       
        [Authorize]
        [Route("GetAll")]
        [HttpPost]
        public async Task<IActionResult> GetAll(GridOptions options)
        {

            var result = _sec_sa_menuposition.GetGrid(options);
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

            var result = _sec_sa_menuposition.GetByID(id).FirstOrDefault();
            await Task.Delay(1).ConfigureAwait(true);

            return Ok(new { res = result });
        }
        #endregion

        #region Delete
       
        [Route("Delete")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> Delete(sec_sa_menupositionEntity sec_sa_menuposition)
        {

            string result = _sec_sa_menuposition.Delete(sec_sa_menuposition);

            //await
            await Task.Delay(1).ConfigureAwait(true);

            return Ok(new { res = result });
        }
        #endregion

       
    }
}
