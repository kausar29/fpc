using BusinessDataModel.Entities;
using BusinessDataModel.Entities.FairShopManagement;
using BusinessDataModel.EntityBase;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Cors;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using RepositoryLayer.Repository.AnotherApps;
using RepositoryLayer.Repository.SEC_Employee;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace AdminPanel.Controllers.Security
{
    //[AllowAnonymous]
    [EnableCors("AllowSpecificOrigin")]
    [Route("api/Employee")]
    [ApiController]
    public class EmployeeController : Controller
    {
        #region Constractor

        private readonly Isec_sa_employeeRepository _sec_sa_employee;
      //  private readonly IAnotherAppsRepository _rptry_AnotherApps;

        public EmployeeController(Isec_sa_employeeRepository sec_sa_employee)
        {
            _sec_sa_employee = sec_sa_employee;
          //  _rptry_AnotherApps = rptry_AnotherApps;
        }
        #endregion

        [Authorize]
        [Route("GetDropDownPayroll")]
        [HttpPost]
        public async Task<IActionResult> GetDropDownPayroll()
        {
            var result = _sec_sa_employee.GetDropDownPayroll();
            //await
            await Task.Delay(1).ConfigureAwait(true);
            return Ok(new { res = result });
        }
        #region Create/UpdateAllEmployee
        [Route("CreateUpdateAllEmployee")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> CreateUpdateAllEmployee(fsm_item_select_vm _dataValue)
        {
            string result =await _sec_sa_employee.CreateUpdateAllEmployee(_dataValue);
            //string result = "1";
            //await
            await Task.Delay(1).ConfigureAwait(true);
            return Ok(new { res = result });
        }
        #endregion

        #region Create/DeductionAllEmployee
        [Route("GetSalaryDeduction/{payrollid}/{allemp}/{userid}")]
        [HttpGet]
        public async Task<IActionResult> GetSalaryDeduction(int payrollid, int allemp, int userid) 
        {
            string result =  await _sec_sa_employee.ResetSalaryDeduction(payrollid, allemp, userid);

            return Ok(new { res = result });

        }
        #endregion
    }
}
