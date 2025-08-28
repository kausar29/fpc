using BusinessDataModel.Entities.FairShopManagement;
using BusinessDataModel.Entities.FairShopManagement.Setup;
using BusinessDataModel.EntityBase;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Cors;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using RepositoryLayer.Repository.FairShopManagement.PolicyManagement.WorkerWiseCategory;
using RepositoryLayer.Repository.FairShopManagement.SalesRate;
using System.Threading.Tasks;

namespace AdminPanel.Controllers.FairShopManagement.PolicyManagement
{
    // [AllowAnonymous]
    [EnableCors("AllowSpecificOrigin")]
    [Route("api/FSM_WorkerACategory")]
    [ApiController]

    public class FSM_WorkerACategoryController : ControllerBase
    {
        #region Constractor

        private readonly Ifsm_workerWiseCategoryRepository _workerACategory;
        public FSM_WorkerACategoryController(Ifsm_workerWiseCategoryRepository fsm_rpstry)
        {
            _workerACategory = fsm_rpstry;
        }
        #endregion

        #region Create/Update

        [Route("CreateUpdate")]
        [HttpPost]
        [Authorize]
        // public async Task<IActionResult> CreateUpdate(fsm_common_info formDataValue) => Ok(new { res = await _fsm_accounthead.AddUpdate(formDataValue) });
        public async Task<IActionResult> CreateUpdate(fsm_common_info formDataValue)
        {
            Input_Output_Vm result = await _workerACategory.AddUpdate(formDataValue);
            return Ok(new { res = result });

        }

        #endregion

        #region GetAll

        [Authorize]
        [Route("GetAll")]
        [HttpPost]
        public async Task<IActionResult> GetAll(GridOptions options, string param1)
        {
            var result = await _workerACategory.GetGrid(options, param1);
            return Ok(new { res = result });
        }
        #endregion

        #region GetByID

        [Route("GetByID/{id}")]
        [Authorize]
        [HttpPost]
        public async Task<IActionResult> GetByID(string id)
        {
            var result = _workerACategory.GetByID(id);
            await Task.Delay(1).ConfigureAwait(true);
            return Ok(new { res = result });
        }
        #endregion

        #region Delete

        [Route("Delete")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> Delete(fsm_common_info formDataValue)
        {
            Input_Output_Vm result = await _workerACategory.Delete(formDataValue);
            return Ok(new { res = result });
        }
        #endregion

    }
}
