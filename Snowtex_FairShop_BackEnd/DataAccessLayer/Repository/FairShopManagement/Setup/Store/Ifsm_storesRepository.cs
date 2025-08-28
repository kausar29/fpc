using BusinessDataModel.Entities.FairShopManagement.Setup;
using BusinessDataModel.EntityBase;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace RepositoryLayer.Repository.FairShopManagement.Setup.Store
{
    public partial interface Ifsm_storesRepository
    {
        Task<Input_Output_Vm> AddUpdate(fsm_storevm _addDataValue);
        fsm_storevm GetByID(string id);
        Task<Input_Output_Vm> Delete(fsm_storevm _delDataValue);
        Task<GridEntity<fsm_storevm>> GetGrid(GridOptions options, string param1);
    }
}
