using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using BusinessDataModel.Entities.FairShopManagement;
using BusinessDataModel.EntityBase;


namespace RepositoryLayer.Repository.FairShopManagement.StockInventory
{
    public partial interface Ifsm_stockInventorysRepository
    {
        Task<Input_Output_Vm> AddUpdate(stock_inventory_vm _addDataValue);
        Task<GridEntity<stock_inventory_vm>> GetGrid(GridOptions options, string param1, string param2, int param3);
        #region Limit Qty
        Task<Input_Output_Vm> SetSalesQuantityLimit(stock_inventory_vm _addDataValue);
        Task<GridEntity<stock_inventory_vm>> QTYLTGetGrid(GridOptions options, string param1);
        stock_inventory_vm QTYLTGetByID(string id);
        #endregion
        Task<Input_Output_Vm> ResetOverSellingQuantity(fsm_approval_status_changed invoiceinfoVm);
        Task<Input_Output_Vm> CopyToGeneralInventoryStock(int userid);
        List<stock_inventory_vm> WaitingStockInventory(string param);
        Task<Input_Output_Vm> WaitingStockApproved(int itemid, decimal quantity,int storeId, int userid, Guid adloginid, decimal salesrate, decimal localrate);
        List<stock_inventory_vm> WaitingGroupItemList(string param);
        Task<Input_Output_Vm> WaitingStockSpilit( int userid, Guid adloginid, int itemid, decimal rate, int storeid, List<stock_inventory_split_vm> obj); 
    }
}
