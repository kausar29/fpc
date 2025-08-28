using BusinessDataModel.Entities.FairShopManagement.Setup;
using BusinessDataModel.EntityBase;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace RepositoryLayer.Repository.FairShopManagement.Setup.Store_Wise_Item
{
    public partial interface Ifsm_store_Wise_ItemsRepository
    {
        Task<Input_Output_Vm> AddUpdate(fsm_store_wise_item _addDataValue);
        fsm_store_wise_item GetByID(string id);
        Task<Input_Output_Vm> Delete(fsm_store_wise_item _delDataValue);
        Task<GridEntity<fsm_store_wise_item>> GetGrid(GridOptions options, string param1);
    }
}
