using BusinessDataModel.Entities.Setup;
using BusinessDataModel.EntityBase;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Cors;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using RepositoryLayer.IRepository;
using RepositoryLayer.Repository.SEC_Departments;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace AdminPanel.Controllers.Setup
{
    // [AllowAnonymous]
    [EnableCors("AllowSpecificOrigin")]
    [Authorize]
    [Route("api/Department")]
    [ApiController]
    public class DepartmentController : Controller
    {
        #region Constractor
        
        private readonly Isec_departmentsRepository _sec_departments;
        public DepartmentController(Isec_departmentsRepository sec_departments)
        {
            _sec_departments = sec_departments;
        }
        #endregion

        #region Create/Update
       
        [Route("CreateUpdate")]
        [HttpPost]
        
        public async Task<IActionResult> CreateUpdate(sec_departmentsEntity sec_departments)
        {
            string result = _sec_departments.AddUpdate(sec_departments);
            //await
            await Task.Delay(1).ConfigureAwait(true);
            return Ok(new { res = result });
        }
        #endregion

        #region GetAll
       
        
        [Route("GetAll")]
        [HttpPost]
        public async Task<IActionResult> GetAll(GridOptions options, string param1)
        {

            var result = _sec_departments.GetGrid(options,param1);
            //await
            await Task.Delay(1).ConfigureAwait(true);

            return Ok(new { res = result });
        }
        #endregion

        #region GetByID
       
        [Route("GetByID/{id}")]
        
        [HttpPost]
        public async Task<IActionResult> GetByID(string id)
        {

            var result = _sec_departments.GetByID(id).FirstOrDefault();
            await Task.Delay(1).ConfigureAwait(true);

            return Ok(new { res = result });
        }
        #endregion

        #region Delete
       
        [Route("Delete")]
        [HttpPost]
       
        public async Task<IActionResult> Delete(sec_departmentsEntity sec_departments)
        {

            string result = _sec_departments.Delete(sec_departments);

            //await
            await Task.Delay(1).ConfigureAwait(true);

            return Ok(new { res = result });
        }
        #endregion
    }
}
