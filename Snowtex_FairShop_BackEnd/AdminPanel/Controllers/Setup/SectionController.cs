using BusinessDataModel.Entities.Setup;
using BusinessDataModel.EntityBase;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Cors;
using Microsoft.AspNetCore.Mvc;
using RepositoryLayer.Repository.SEC_BU_Section;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace AdminPanel.Controllers.Setup
{
    // [AllowAnonymous]
    [EnableCors ("AllowSpecificOrigin")]
    [Route ("api/Section")]
    [ApiController]
    public class SectionController : Controller
    {
        #region Constractor

        private readonly Isec_bu_sectionRepository _sec_bu_section;
        public SectionController (Isec_bu_sectionRepository sec_bu_section)
        {
            _sec_bu_section = sec_bu_section;
        }
        #endregion
        #region Create/Update

        [Route ("CreateUpdate")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> CreateUpdate (sec_bu_sectionEntity sec_bu_section)
        {
            string result =await _sec_bu_section.AddUpdate (sec_bu_section);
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

            var result = _sec_bu_section.GetGrid (options, param1);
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

            var result = _sec_bu_section.GetByID (id).FirstOrDefault ();
            await Task.Delay (1).ConfigureAwait (true);

            return Ok (new { res = result });
        }
        #endregion
        #region Delete

        [Route ("Delete")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> Delete (sec_bu_sectionEntity sec_bu_section)
        {
            string result =await _sec_bu_section.Delete (sec_bu_section);

            //await
            await Task.Delay (1).ConfigureAwait (true);

            return Ok (new { res = result });
        }
        #endregion
    }
}
