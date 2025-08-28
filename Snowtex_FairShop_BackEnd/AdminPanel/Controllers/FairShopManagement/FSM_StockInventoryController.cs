using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using BusinessDataModel.Entities.FairShopManagement;
using BusinessDataModel.Entities.FairShopManagement.Setup;
using BusinessDataModel.EntityBase;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Cors;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using RepositoryLayer.Repository.FairShopManagement.StockInventory;

namespace AdminPanel.Controllers.FairShopManagement
{

    // [AllowAnonymous]
    [EnableCors("AllowSpecificOrigin")]
    [Route("api/FSM_StockInventory")]
    [ApiController]
    public class FSM_StockInventoryController : ControllerBase
    {
        #region Constractor

        private readonly Ifsm_stockInventorysRepository _fsm_rpstry;
        public FSM_StockInventoryController(Ifsm_stockInventorysRepository fsm_rpstry)
        {
            _fsm_rpstry = fsm_rpstry;
        }
        #endregion

        #region Create/Update

        [Route("CreateUpdate")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> CreateUpdate(stock_inventory_vm formDataValue)
        {
            Input_Output_Vm result = await _fsm_rpstry.AddUpdate(formDataValue);
            return Ok(new { res = result });
        }
        #endregion


        #region GetAll

        [Authorize]
        [Route("GetAll")]
        [HttpPost]
        public async Task<IActionResult> GetAll(GridOptions options, string param1, bool param2, int param3 = 0)
        {
            var result = await _fsm_rpstry.GetGrid(options, param1, param2 ? "1" : "", param3);
            return Ok(new { res = result});
        }
        #endregion
        #region Set Sales Quantity Limit

        [Route("SetSalesQuantityLimit")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> SetSalesQuantityLimit(stock_inventory_vm formDataValue)
        {
            Input_Output_Vm result =await _fsm_rpstry.SetSalesQuantityLimit(formDataValue);
            return Ok(new { res = result });
        }
        [Authorize]
        [Route("QTYLTGetGrid")]
        [HttpPost]
        public async Task<IActionResult> QTYLTGetGrid(GridOptions options, string param1)
        {
            var result = await _fsm_rpstry.QTYLTGetGrid(options, param1);
            return Ok(new { res = result });
        }
        [Authorize]
        [Route("QTYLTGetByID/{id}")]
        [HttpPost]
        public async Task<IActionResult> QTYLTGetByID(string id)
        {
            var result =  _fsm_rpstry.QTYLTGetByID(id);
            //await
            await Task.Delay(1).ConfigureAwait(true);
            return Ok(new { res = result });
        }
        #endregion

        #region Reset Over Selling Invoice number
        [Authorize]
        [Route("ResetOverSellingQuantity")]
        [HttpPost]
        public async Task<IActionResult> ResetOverSellingQuantity(fsm_approval_status_changed invoiceinfoVm)
        {
            var result = _fsm_rpstry.ResetOverSellingQuantity(invoiceinfoVm);
            //await
            await Task.Delay(1).ConfigureAwait(true);
            return Ok(new { res = result });
        }
        #endregion
        #region Copy To General Inventory for Stock Add
        [Authorize]
        [Route("CopyToGeneralInventoryStock/{userid}")]
        [HttpPost]
        public async Task<IActionResult> CopyToGeneralInventoryStock(int userid)
        {
            var result = _fsm_rpstry.CopyToGeneralInventoryStock(userid);
            //await
            await Task.Delay(1).ConfigureAwait(true);
            return Ok(new { res = result });
        }
        [Authorize]
        [Route("WaitingStockInventory/{param}")]
        [HttpPost]
        public async Task<IActionResult> WaitingStockInventory(string param= "")
        {
            var result = _fsm_rpstry.WaitingStockInventory(param);
            //await
            await Task.Delay(1).ConfigureAwait(true);
            return Ok(new { res = result });
        }

        [Authorize]
        [Route("WaitingGroupItemList/{param}")]
        [HttpPost]
        public async Task<IActionResult> WaitingGroupItemList(string param = "")
        {
            var result = _fsm_rpstry.WaitingGroupItemList(param);
            //await
            await Task.Delay(1).ConfigureAwait(true);
            return Ok(new { res = result }); 
        }



        [Authorize]
        [Route("WaitingStockApproved/{itemid}/{quantity}/{storeid}/{userid}/{adloginid}/{salesrate}/{localrate}")]
        [HttpPost]
        public async Task<IActionResult> WaitingStockApproved(int itemid, decimal quantity,int storeid, int userid, Guid adloginid, decimal salesrate, decimal localrate)
        {
            var result = _fsm_rpstry.WaitingStockApproved(itemid, quantity, storeid, userid,adloginid,salesrate,localrate);
            //await
            await Task.Delay(1).ConfigureAwait(true);
            return Ok(new { res = result });
        }

        [Authorize]
        [Route("WaitingStockSpilit/{userid}/{adloginid}/{itemid}/{rate}/{storeid}")]  
        [HttpPost]
        public async Task<IActionResult> WaitingStockSpilit( int userid, Guid adloginid, int itemid, decimal rate, int storeid, List<stock_inventory_split_vm> obj)
        {
            var result = _fsm_rpstry.WaitingStockSpilit(userid, adloginid,  itemid,  rate, storeid, obj);
            //await
            await Task.Delay(1).ConfigureAwait(true);
            return Ok(new { res = result });
        }
        #endregion
    }
}
