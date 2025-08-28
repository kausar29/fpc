using BusinessDataModel.Entities.Setup;
using BusinessDataModel.EntityBase;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Cors;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using RepositoryLayer.Repository.SEC_Companys;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace AdminPanel.Controllers.Setup
{
    // [AllowAnonymous]
    [EnableCors("AllowSpecificOrigin")]
    [Route("api/Company")]
    [ApiController]
    public class CompanyController : Controller
    {
        #region Constractor

        private readonly Isec_companysRepository _sec_companys;
        public CompanyController(Isec_companysRepository sec_companys)
        {
            _sec_companys = sec_companys;
        }
        #endregion

        #region Create/Update
       
        [Route("CreateUpdate")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> CreateUpdate(sec_companysEntity sec_companys)
        {
            string result = _sec_companys.AddUpdate(sec_companys);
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

            var result = _sec_companys.GetGrid(options, param1);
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

            var result = _sec_companys.GetByID(id).FirstOrDefault();
            await Task.Delay(1).ConfigureAwait(true);

            return Ok(new { res = result });
        }
        #endregion

        #region Delete
       
        [Route("Delete")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> Delete(sec_companysEntity sec_companys)
        {

            string result = _sec_companys.Delete(sec_companys);

            //await
            await Task.Delay(1).ConfigureAwait(true);

            return Ok(new { res = result });
        }
        #endregion
    }
}
