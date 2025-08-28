using BusinessDataModel.Entities.Setup;
using BusinessDataModel.EntityBase;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Cors;
using Microsoft.AspNetCore.Mvc;
using RepositoryLayer.Repository.SEC_BU_SubSection;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace AdminPanel.Controllers.Setup
{
    // [AllowAnonymous]
    [EnableCors ("AllowSpecificOrigin")]
    [Route ("api/SubSection")]
    [ApiController]
    public class SubSectionController : Controller
    {

        #region Constractor

        private readonly Isec_bu_subsectionRepository _sec_bu_subsection;
        public SubSectionController (Isec_bu_subsectionRepository sec_bu_subsection)
        {
            _sec_bu_subsection = sec_bu_subsection;
        }
        #endregion
        #region Create/Update

        [Route ("CreateUpdate")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> CreateUpdate (sec_bu_subsectionEntity sec_bu_subsection)
        {
            string result = _sec_bu_subsection.AddUpdate (sec_bu_subsection);
            //await
            await Task.Delay (1).ConfigureAwait (true);
            return Ok (new { res = result });
        }
        #endregion
        #region GetAll

        [Authorize]
        [Route ("GetAll")]
        [HttpPost]
        public async Task<IActionResult> GetAll (GridOptions options, string param1)
        {

            var result = _sec_bu_subsection.GetGrid (options, param1);
            //await
            await Task.Delay (1).ConfigureAwait (true);

            return Ok (new { res = result });
        }
        #endregion
        #region GetByID

        [Route ("GetByID/{id}")]
        [Authorize]
        [HttpPost]
        public async Task<IActionResult> GetByID (string id)
        {

            var result = _sec_bu_subsection.GetByID (id).FirstOrDefault ();
            await Task.Delay (1).ConfigureAwait (true);

            return Ok (new { res = result });
        }
        #endregion
        #region Delete

        [Route ("Delete")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> Delete (sec_bu_subsectionEntity sec_bu_subsection)
        {
            string result = _sec_bu_subsection.Delete (sec_bu_subsection);

            //await
            await Task.Delay (1).ConfigureAwait (true);

            return Ok (new { res = result });
        }
        #endregion
    }
}
