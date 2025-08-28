using BusinessDataModel.Entities.Security;
using BusinessDataModel.EntityBase;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Cors;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using RepositoryLayer.Repository.SEC_SA_MenuAction;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace AdminPanel.Controllers.Security
{
    // [AllowAnonymous]
    [EnableCors("AllowSpecificOrigin")]
    [Route("api/MenuAction")]
    [ApiController]
    public class MenuActionController : Controller
    {
        #region Constractor

        private readonly Isec_sa_menuactionRepository _sec_sa_menuaction;
        public MenuActionController(Isec_sa_menuactionRepository sec_sa_menuaction)
        {
            _sec_sa_menuaction = sec_sa_menuaction;
        }
        #endregion

        #region Create/Update
        
        [Route("CreateUpdate")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> CreateUpdate(sec_sa_menuactionEntity sec_sa_menuaction)
        {
            string result = _sec_sa_menuaction.AddUpdate(sec_sa_menuaction);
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

            var result = _sec_sa_menuaction.GetGrid(options);
            //await
            await Task.Delay(1).ConfigureAwait(true);

            return Ok(new { res = result });
        }
        
        [Authorize]
        [Route("GetAllMenuActionInsert")]
        [HttpPost]
        public async Task<IActionResult> GetAllMenuActionInsert()
        {

            var result = _sec_sa_menuaction.GetGridInsertMenu();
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

            var result = _sec_sa_menuaction.GetByID(id).FirstOrDefault();
            await Task.Delay(1).ConfigureAwait(true);

            return Ok(new { res = result });
        }
        
        [Route("GetActionByMenuID/{id}")]
        [Authorize]
        [HttpPost]
        public async Task<IActionResult> GetActionByMenuID(string id)
        {

            var result = _sec_sa_menuaction.GetGridUpdateMenu(id).ToList();
            await Task.Delay(1).ConfigureAwait(true);

            return Ok(new { res = result });
        }
        #endregion

        #region Delete
        
        [Route("Delete")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> Delete(sec_sa_menuactionEntity sec_sa_menuaction)
        {

            string result = _sec_sa_menuaction.Delete(sec_sa_menuaction);

            //await
            await Task.Delay(1).ConfigureAwait(true);

            return Ok(new { res = result });
        }
        #endregion
    }
}
