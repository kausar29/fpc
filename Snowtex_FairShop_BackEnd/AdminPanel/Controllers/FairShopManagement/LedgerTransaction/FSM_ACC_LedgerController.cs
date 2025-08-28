using BusinessDataModel.Entities.FairShopManagement.LadgerTransaction;
using BusinessDataModel.EntityBase;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Cors;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using RepositoryLayer.Repository.FairShopManagement.LadgerTransaction.FSM_ACC_Ledger;
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Threading.Tasks;

namespace AdminPanel.Controllers.FairShopManagement.LedgerTransaction
{
  

    [EnableCors("AllowSpecificOrigin")]
    [Route("api/FSM_ACC_Ledger")]
    [ApiController]
    public class FSM_ACC_LedgerController : ControllerBase
    {
        #region Constractor
        private readonly Ifsm_FSM_ACC_LedgerRepository _ladger_rpstry;
        public FSM_ACC_LedgerController(Ifsm_FSM_ACC_LedgerRepository ladger_rpstry) 
        {
            _ladger_rpstry = ladger_rpstry;
        }
        #endregion

        #region  FSM_ACC_Ledger Date: 07/07/2024  
        [Route("CreateUpdate")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> CreateUpdate(PFLadgerDatas formDataValue)
        {
            Input_Output_Vm result = await _ladger_rpstry.AddUpdate(formDataValue);
            return Ok(new { res = result });
        }
        #endregion

        #region GetAll
        [Authorize]
        [Route("GetAll")]
        [HttpPost]
        public async Task<IActionResult> GetAll(GridOptions options, string param1)
        {
            var result = await _ladger_rpstry.GetGrid(options, param1);
            return Ok(new { res = result });
        }
        #endregion

        #region GetByID
        [Route("GetByID/{id}")]
        [Authorize]
        [HttpPost]
        public async Task<IActionResult> GetByID(string id)
        {
            var result = _ladger_rpstry.GetByID(id);
            await Task.Delay(1).ConfigureAwait(true);
            return Ok(new { res = result });
        }
        #endregion

        #region Delete
        [Route("Delete")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> Delete(PFLadgerDatas formDataValue)
        {
            Input_Output_Vm result = await _ladger_rpstry.Delete(formDataValue); 
            return Ok(new { res = result });
        }
        #endregion

        #region downLoad Legder Excel
        [HttpGet("GetSampleFile")]
        public async Task<IActionResult> GetSampleFile()
        {
            var filePath = Path.Combine(Directory.GetCurrentDirectory(), "uploadFiles", "FPC_Voucher_Upload_Format.xlsx");
            var fileBytes = await System.IO.File.ReadAllBytesAsync(filePath);
            return File(fileBytes, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "FPC_Voucher_Upload_Format.xlsx");
        }
        #endregion
        #region  upload Excel data Date: 08/07/2024
        [Route("uploadledgerdata")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> uploadledgerdata(FSM_ACC_Ledger_Upload_Model formDataValue)   
        {

            Input_Output_Vm result = await _ladger_rpstry.uploadLedger(formDataValue);
            return Ok(new { res = result });
        }

        #endregion

    }
}
